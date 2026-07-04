<?php
session_start();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $message = trim($_POST['message'] ?? '');
    if ($name !== '' && $email !== '' && $phone !== '' && $message !== '') {
        $to = 'isrcargo@gmail.com';
        $subject = 'New contact form message';
        $body = "Name: {$name}\nEmail: {$email}\nPhone: {$phone}\n\nMessage:\n{$message}";
        $headers = "From: no-reply@isrshipping.com\r\nReply-To: {$email}\r\nContent-Type: text/plain; charset=UTF-8";
        @mail($to, $subject, $body, $headers);
        $success = true;
    }
}
?><!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact ISR International Shipping Routes</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="header" id="header">
        <div class="container">
            <nav class="navbar">
                <a href="index.html" class="logo">
                    <img src="logo.png" alt="ISR International Shipping Routes Logo">
                    <div class="logo-text">ISR International Shipping Routes <span>Marine Cargo Services</span></div>
                </a>
            </nav>
        </div>
    </header>
    <main class="section-padding">
        <div class="container">
            <h1>Contact Us</h1>
            <?php if (!empty($success)): ?><p class="alert alert-success">Thank you! Your message has been sent.</p><?php endif; ?>
            <form action="contact.php" method="post" style="max-width:600px; margin-top:20px;">
                <div style="display:grid; gap:15px;">
                    <input type="text" name="name" placeholder="Your Name" required>
                    <input type="email" name="email" placeholder="Your Email" required>
                    <input type="tel" name="phone" placeholder="Your Phone" required>
                    <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
                    <button type="submit" class="btn btn-primary">Send Message</button>
                </div>
            </form>
        </div>
    </main>
</body>
</html>
