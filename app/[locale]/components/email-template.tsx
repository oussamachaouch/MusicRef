import * as React from 'react';

interface EmailTemplateProps {
  text: string;
  firstname: string;
  lastname: string;
  email: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  text,
  firstname,
  lastname,
  email
}) => (
  <div>
    <p>{text}</p>
    <h4>{`Sender name: ${firstname} ${lastname}`}</h4>
    <h4>{`Sender Email: ${email}`}</h4>
    <p>Best regards</p>
  </div>
);