"use client"

import { useTranslations } from 'next-intl';
import Form from 'next/form'
import { redirect } from 'next/navigation';
import React from 'react'

const ContactMe = () => {
    const t = useTranslations("About");
    const submit = async (formData: FormData) => {
        console.log("SERVER_PATH ", process.env.SERVER_PATH);
        console.log("API_PATH ", process.env.API_PATH);
        const response = await fetch(`${process.env.SERVER_PATH}/${process.env.API_PATH}/sendMail`,{
            method: 'POST',
            body: JSON.stringify({
                to: process.env.MAIL_TO,
                from: formData.get('email'),
                subject: formData.get('subject'),
                text: formData.get('message'),
                firstname: formData.get('firstname'),
                lastname: formData.get('lastname')
            })
        });
        if(!response.ok) throw new Error("Failed to GET data");
        alert('Email sent!')
    };
  return (
    <>
            <Form action={submit} className='flex flex-col m-4 '>
            {/* On submission, the input value will be appended to 
                the URL, e.g. /search?query=abc */}
            <div className='grid grid-cols-2 gap-4' >
              <div className='flex-1'>
                <div className='font-bold'>{t("lastname")}</div>
                <input className='border-2 rounded-md mb-4 p-2 w-full' placeholder={t('lastname')} name="lastname" />
              </div>
              <div className='flex-1'>
                <div className='font-bold'>{t("firstname")}</div>
                <input className='border-2 rounded-md mb-4 p-2 w-full' placeholder={t('firstname')} name="firstname" />
              </div>
            </div>
            <div className='font-bold'>{t("email")}</div>
            <input className='border-2 rounded-md mb-4 p-2' placeholder={t('email')} name="email" />
            <div className='font-bold'>{t("subject")}</div>
            <input className='border-2 rounded-md mb-4 p-2' placeholder={t('subject')} name="subject" />
            <div className='font-bold'>{t("message")}</div>
            <textarea className='border-2 rounded-md mb-4 p-2' name="message" placeholder={t('messagePlaceholder')} />
            <button className='border-0 rounded-md text-white bg-black' type="submit">
              <div className='mx-4 my-2'>
                {t("Submit")}
              </div>
            </button>
          </Form>
    </>
  )
}

export default ContactMe