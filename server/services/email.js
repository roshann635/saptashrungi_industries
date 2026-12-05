import nodemailer from 'nodemailer';
import config from '../config/index.js';

let transporter = null;

const getTransporter = () => {
  if (!transporter && config.smtp.host && config.smtp.user) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass
      }
    });
  }
  return transporter;
};

export const sendEnquiryNotification = async (enquiry) => {
  const transport = getTransporter();
  if (!transport) {
    console.log('Email not configured. Enquiry saved but email notification skipped.');
    return false;
  }

  const productList = enquiry.products && enquiry.products.length > 0
    ? enquiry.products.map(p => `- ${p.productName || 'Product'} (Qty: ${p.quantity || 1})`).join('\n')
    : 'No specific products selected';

  const mailOptions = {
    from: config.smtp.from,
    to: config.smtp.user || 'industries.saptashrungi@gmail.com',
    subject: `New Enquiry - ${enquiry.enquiryReference} from ${enquiry.customerName}`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #173F35; padding: 20px; text-align: center;">
          <h1 style="color: #F8F6F1; margin: 0;">New Enquiry Received</h1>
        </div>
        <div style="padding: 24px; background: #F8F6F1;">
          <p style="color: #173F35; font-size: 16px;"><strong>Reference:</strong> ${enquiry.enquiryReference}</p>
          <hr style="border: none; border-top: 1px solid #EAE2D7;">
          <h3 style="color: #173F35;">Customer Details</h3>
          <p><strong>Name:</strong> ${enquiry.customerName}</p>
          ${enquiry.companyName ? `<p><strong>Company:</strong> ${enquiry.companyName}</p>` : ''}
          <p><strong>Email:</strong> ${enquiry.email}</p>
          <p><strong>Phone:</strong> ${enquiry.phone}</p>
          ${enquiry.city ? `<p><strong>Location:</strong> ${enquiry.city}${enquiry.state ? ', ' + enquiry.state : ''}</p>` : ''}
          
          <h3 style="color: #173F35;">Enquiry Details</h3>
          ${enquiry.projectType ? `<p><strong>Project Type:</strong> ${enquiry.projectType}</p>` : ''}
          <p><strong>Products:</strong></p>
          <pre style="background: #fff; padding: 12px; border-radius: 4px;">${productList}</pre>
          ${enquiry.requirements ? `<p><strong>Requirements:</strong> ${enquiry.requirements}</p>` : ''}
          ${enquiry.timeline ? `<p><strong>Timeline:</strong> ${enquiry.timeline}</p>` : ''}
        </div>
        <div style="background: #102F29; padding: 16px; text-align: center;">
          <p style="color: #B58A60; margin: 0; font-size: 14px;">Saptashrungi Furniture - Enquiry Management System</p>
        </div>
      </div>
    `
  };

  try {
    await transport.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
};

export const sendContactNotification = async (contact) => {
  const transport = getTransporter();
  if (!transport) {
    console.log('Email not configured. Contact message saved but notification skipped.');
    return false;
  }

  const mailOptions = {
    from: config.smtp.from,
    to: config.smtp.user || 'industries.saptashrungi@gmail.com',
    subject: `Contact Message from ${contact.name} - ${contact.enquiryType || 'General'}`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #173F35; padding: 20px; text-align: center;">
          <h1 style="color: #F8F6F1; margin: 0;">New Contact Message</h1>
        </div>
        <div style="padding: 24px; background: #F8F6F1;">
          <p><strong>Name:</strong> ${contact.name}</p>
          <p><strong>Email:</strong> ${contact.email}</p>
          <p><strong>Phone:</strong> ${contact.phone}</p>
          ${contact.enquiryType ? `<p><strong>Type:</strong> ${contact.enquiryType}</p>` : ''}
          <p><strong>Message:</strong></p>
          <p style="background: #fff; padding: 12px; border-radius: 4px;">${contact.message}</p>
        </div>
      </div>
    `
  };

  try {
    await transport.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
};
