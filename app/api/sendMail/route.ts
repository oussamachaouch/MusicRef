import { EmailTemplate } from "@/app/[locale]/components/email-template";
import { Resend } from "resend";

export async function POST(request: Request){
        const body = await request.json();
        console.log('body in POST:', body);
        return sendMail(body);
   
}

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendMail(body: {to: string, from: string, subject: string|null , text: string, firstname: string, lastname: string}): Promise<Response>{
    try {
        console.log("body: ",body);
        console.log("body type: ",typeof(body));
        const { data, error } = await resend.emails.send({
            from: 'Acme <onboarding@resend.dev>',
            to: [body.to],
            subject: body.subject || 'no subject',
            react: EmailTemplate({text: body.text,firstname: body.firstname, lastname: body.lastname, email: body.from})
        });
        if(error){
            console.log('error',error);
            return Response.json({ error },{ status: 500 });
        }
        return Response.json(data);
    } catch (error) {
        console.log('error',error);
        return Response.json({ error },{ status: 500 });
    }
   
}