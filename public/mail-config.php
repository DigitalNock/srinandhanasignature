<?php
/**
 * Sri Nandana Signature – enquiry mail settings
 * ------------------------------------------------------------------
 * 1. In Hostinger hPanel > Emails, create a mailbox on the site's domain,
 *    e.g. enquiry@yourdomain.com, and put its login below.
 * 2. Leads are sent TO the addresses in 'to' and copied to 'cc'.
 * 3. This file is blocked from public access by .htaccess.
 */
return [
    // ---- SMTP login (Hostinger) ----
    // Hostinger mailbox: smtp.hostinger.com  |  Gmail (with App Password): smtp.gmail.com
    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,                         // 465 = SSL, 587 = STARTTLS
    'smtp_secure' => 'ssl',                       // 'ssl' or 'tls'
    'smtp_user' => 'testmaildigitalnock@gmail.com',    // TODO: Hostinger mailbox
    'smtp_pass' => 'hknh xgym mhmr oomx',                 // TODO: mailbox password

    // ---- Sender shown on the lead email (must be the SMTP mailbox) ----
    'from_email' => 'testmaildigitalnock@gmail.com',    // TODO: MUST be the same address as smtp_user
    'from_name' => 'Sri Nandana Signature Website',

    // ---- Who receives the leads ----
    'to' => ['info@spacez.in'],                  // Sri Nandana sales (from the brochure)
    'cc' => ['testmaildigitalnock@gmail.com'],           // TODO: DigitalNock copy – replace with your address
    'bcc' => [],

    // ---- Safety ----
    'allowed_origins' => [],          // e.g. ['https://srinandanasignature.com']; empty = same host only
    'max_per_hour' => 6,           // per IP address
    'save_leads_csv' => true,        // backup copy in /leads/leads.csv (blocked from the web)
];