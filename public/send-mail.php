<?php
/**
 * Sri Nandana Signature – enquiry form handler
 * Receives JSON from the React form and emails it to the sales team over SMTP.
 * No libraries needed (plain PHP 7.4+ with OpenSSL + mbstring, standard on Hostinger).
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply(int $code, array $data): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// Real settings can live OUTSIDE public_html (safer, and not overwritten by Git deploys):
//   /home/<user>/domains/<domain>/sns-mail-config.php   (one folder above public_html)
// Otherwise the mail-config.php next to this file is used.
$cfgFile = null;
foreach ([dirname(__DIR__) . '/sns-mail-config.php', __DIR__ . '/mail-config.php'] as $f) {
    if (is_file($f)) {
        $cfgFile = $f;
        break;
    }
}
if (!$cfgFile)
    reply(500, ['ok' => false, 'error' => 'Mail is not configured.']);
$cfg = require $cfgFile;

/* ---------- origin check ---------- */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST);
    $allowed = $cfg['allowed_origins'] ?? [];
    $sameHost = $host && strcasecmp($host, explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]) === 0;
    if (!$sameHost && !in_array($origin, $allowed, true))
        reply(403, ['ok' => false, 'error' => 'Not allowed.']);
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    reply(204, []);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST')
    reply(405, ['ok' => false, 'error' => 'Method not allowed.']);

/* ---------- input ---------- */
$raw = file_get_contents('php://input') ?: '';
if (strlen($raw) > 20000)
    reply(413, ['ok' => false, 'error' => 'Request too large.']);
$in = json_decode($raw, true);
if (!is_array($in))
    $in = $_POST;

$clean = static function ($v, int $max = 200): string {
    $v = is_string($v) ? $v : '';
    $v = strip_tags($v);
    $v = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', '', $v) ?? '';   // control chars (keep \n)
    return mb_substr(trim($v), 0, $max);
};
$oneLine = static fn($v, $max = 200) => str_replace(["\r", "\n"], ' ', $clean($v, $max));

// honeypot: bots fill the hidden "website" field – pretend success
if ($clean($in['website'] ?? '') !== '')
    reply(200, ['ok' => true]);

$name = $oneLine($in['name'] ?? '', 80);
$phone = preg_replace('/\D/', '', (string) ($in['phone'] ?? ''));
$email = $oneLine($in['email'] ?? '', 120);
$interest = $oneLine($in['interest'] ?? '', 60);
$unit = $oneLine($in['unit'] ?? '', 160);
$message = $clean($in['message'] ?? '', 1500);
$source = $oneLine($in['source'] ?? 'Website', 80);
$page = $oneLine($in['page'] ?? '', 300);

if (strlen($phone) > 10 && strpos($phone, '91') === 0)
    $phone = substr($phone, 2);
if (mb_strlen($name) < 2)
    reply(422, ['ok' => false, 'error' => 'Please enter your name.']);
if (!preg_match('/^[6-9]\d{9}$/', $phone))
    reply(422, ['ok' => false, 'error' => 'Please enter a valid 10-digit mobile number.']);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))
    reply(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);

/* ---------- rate limit (per IP, per hour) ---------- */
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$dataDir = __DIR__ . '/leads';
if (!is_dir($dataDir))
    @mkdir($dataDir, 0750, true);
$rlFile = $dataDir . '/.rate-' . md5($ip);
$now = time();
$hits = array_filter(array_map('intval', @file($rlFile, FILE_IGNORE_NEW_LINES) ?: []), fn($t) => $t > $now - 3600);
if (count($hits) >= (int) ($cfg['max_per_hour'] ?? 6))
    reply(429, ['ok' => false, 'error' => 'Too many requests. Please call us instead.']);
$hits[] = $now;
@file_put_contents($rlFile, implode("\n", $hits), LOCK_EX);

/* ---------- backup copy ---------- */
date_default_timezone_set('Asia/Kolkata');
$when = date('d M Y, h:i A');
if (!empty($cfg['save_leads_csv'])) {
    $csv = $dataDir . '/leads.csv';
    $new = !is_file($csv);
    if ($fh = @fopen($csv, 'a')) {
        flock($fh, LOCK_EX);
        if ($new)
            fputcsv($fh, ['Date', 'Name', 'Phone', 'Email', 'Interest', 'Unit', 'Message', 'Source', 'Page', 'IP']);
        // prefix to stop spreadsheet formula injection
        $safe = fn($v) => preg_match('/^[=+\-@]/', (string) $v) ? "'" . $v : $v;
        fputcsv($fh, array_map($safe, [$when, $name, $phone, $email, $interest, $unit, $message, $source, $page, $ip]));
        flock($fh, LOCK_UN);
        fclose($fh);
    }
}

/* ---------- email ---------- */
$e = fn($s) => htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
$rows = [
    'Name' => $name,
    'Mobile' => '+91 ' . $phone,
    'Email' => $email ?: '—',
    'Interested in' => $interest ?: '—',
    'Unit' => $unit ?: '—',
    'Message' => $message ?: '—',
    'Form' => $source,
    'Page' => $page ?: '—',
    'Received' => $when . ' IST',
];
$tr = '';
foreach ($rows as $k => $v) {
    $val = $k === 'Mobile' ? '<a href="tel:+91' . $e($phone) . '" style="color:#9a7428">' . $e($v) . '</a>'
        : ($k === 'Email' && $email ? '<a href="mailto:' . $e($email) . '" style="color:#9a7428">' . $e($v) . '</a>' : nl2br($e($v)));
    $tr .= '<tr><td style="padding:10px 14px;border-bottom:1px solid #eee3cf;color:#7a6a55;font-size:13px;width:130px;vertical-align:top">' . $e($k)
        . '</td><td style="padding:10px 14px;border-bottom:1px solid #eee3cf;color:#1c1814;font-size:14px">' . $val . '</td></tr>';
}
$wa = 'https://wa.me/91' . $phone;
$html = '<!doctype html><html><body style="margin:0;background:#f6f1e7;font-family:Arial,Helvetica,sans-serif">'
    . '<div style="max-width:560px;margin:24px auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #eadfc9">'
    . '<div style="background:#1c1814;padding:20px 24px"><div style="color:#e8cd8a;font-size:22px;font-family:Georgia,serif">Sri Nandana Signature</div>'
    . '<div style="color:#c9bda8;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin-top:4px">New website enquiry</div></div>'
    . '<table cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">' . $tr . '</table>'
    . '<div style="padding:18px 24px"><a href="tel:+91' . $e($phone) . '" style="display:inline-block;background:#c39a45;color:#1c1814;text-decoration:none;padding:10px 18px;border-radius:30px;font-weight:bold;font-size:13px">Call now</a> '
    . '<a href="' . $e($wa) . '" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;padding:10px 18px;border-radius:30px;font-weight:bold;font-size:13px;margin-left:6px">WhatsApp</a></div>'
    . '</div></body></html>';
$text = "New enquiry – Sri Nandana Signature\n\n";
foreach ($rows as $k => $v)
    $text .= str_pad($k . ':', 15) . $v . "\n";

$subject = 'New enquiry: ' . $name . ' (' . ($interest ?: 'Sri Nandana Signature') . ')';
$replyTo = $email ?: null;

try {
    smtp_send($cfg, $subject, $html, $text, $replyTo, $name);
} catch (Throwable $ex) {
    error_log('[send-mail] ' . $ex->getMessage());
    reply(502, ['ok' => false, 'error' => 'We could not send your enquiry right now. Please call +91 9066 663 333.']);
}
reply(200, ['ok' => true]);


/* =================================================================
   Minimal SMTP client (AUTH LOGIN over SSL/TLS)
   ================================================================= */
function smtp_send(array $c, string $subject, string $html, string $text, ?string $replyTo, string $replyName): void
{
    $to = array_values(array_filter($c['to'] ?? [], fn($a) => filter_var($a, FILTER_VALIDATE_EMAIL)));
    $cc = array_values(array_filter($c['cc'] ?? [], fn($a) => filter_var($a, FILTER_VALIDATE_EMAIL)));
    $bcc = array_values(array_filter($c['bcc'] ?? [], fn($a) => filter_var($a, FILTER_VALIDATE_EMAIL)));
    if (!$to)
        throw new RuntimeException('No recipient configured');

    $secure = strtolower($c['smtp_secure'] ?? 'ssl');
    $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $c['smtp_host'] . ':' . (int) $c['smtp_port'];
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $s = @stream_socket_client($remote, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s)
        throw new RuntimeException("Connect failed: $errstr ($errno)");
    stream_set_timeout($s, 20);

    $read = function () use ($s): string {
        $data = '';
        while (($line = fgets($s, 515)) !== false) {
            $data .= $line;
            if (strlen($line) < 4 || $line[3] === ' ')
                break;
        }
        return $data;
    };
    $cmd = function (?string $line, array $ok) use ($s, $read): string {
        if ($line !== null)
            fwrite($s, $line . "\r\n");
        $r = $read();
        if (!in_array((int) substr($r, 0, 3), $ok, true)) {
            throw new RuntimeException('SMTP error after "' . ($line === null ? 'reply' : strtok((string) $line, ' ')) . '": ' . trim($r));
        }
        return $r;
    };

    $helo = preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
    $cmd(null, [220]);
    $cmd("EHLO $helo", [250]);
    if ($secure === 'tls') {
        $cmd('STARTTLS', [220]);
        if (!stream_socket_enable_crypto($s, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
            throw new RuntimeException('STARTTLS failed');
        }
        $cmd("EHLO $helo", [250]);
    }
    $cmd('AUTH LOGIN', [334]);
    fwrite($s, base64_encode($c['smtp_user']) . "\r\n");
    $cmd(null, [334]);
    fwrite($s, base64_encode($c['smtp_pass']) . "\r\n");
    try {
        $cmd(null, [235]);
    } catch (RuntimeException $x) {
        throw new RuntimeException('SMTP login failed – check smtp_user / smtp_pass in mail-config.php');
    }
    $cmd('MAIL FROM:<' . $c['from_email'] . '>', [250]);
    foreach (array_merge($to, $cc, $bcc) as $rcpt)
        $cmd("RCPT TO:<$rcpt>", [250, 251]);
    $cmd('DATA', [354]);

    $enc = fn($str) => '=?UTF-8?B?' . base64_encode($str) . '?=';
    $boundary = 'b_' . bin2hex(random_bytes(12));
    $domain = substr(strrchr($c['from_email'], '@') ?: '@localhost', 1);
    $h = [
        'Date: ' . date('r'),
        'From: ' . $enc($c['from_name']) . ' <' . $c['from_email'] . '>',
        'To: ' . implode(', ', $to),
    ];
    if ($cc)
        $h[] = 'Cc: ' . implode(', ', $cc);
    if ($replyTo)
        $h[] = 'Reply-To: ' . $enc($replyName) . ' <' . $replyTo . '>';
    $h[] = 'Subject: ' . $enc($subject);
    $h[] = 'Message-ID: <' . bin2hex(random_bytes(10)) . '@' . $domain . '>';
    $h[] = 'MIME-Version: 1.0';
    $h[] = 'Content-Type: multipart/alternative; boundary="' . $boundary . '"';

    $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text))
        . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($html))
        . "--$boundary--";

    // base64 bodies never start a line with ".", so no dot-stuffing needed
    fwrite($s, implode("\r\n", $h) . "\r\n\r\n" . $body . "\r\n.\r\n");
    $cmd(null, [250]);
    @fwrite($s, "QUIT\r\n");
    fclose($s);
}
