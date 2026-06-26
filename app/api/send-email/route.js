import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { name, height, color, birthDate } = await request.json();

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>', 
      to: 'pankovskijarsenij591@gmail.com',  
      subject: `Новая анкета от ${name}`,
      html: `
        <h2>Получены новые данные из формы:</h2>
        <p><b>Имя:</b> ${name}</p>
        <p><b>Рост:</b> ${height} см</p>
        <p><b>Любимый цвет:</b> ${color}</p>
        <p><b>Дата рождения:</b> ${birthDate}</p>
      `,
    });

    if (error) {
      console.error('Ошибка внутри Resend:', error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: 'Email sent successfully', data }, { status: 200 });
  } catch (error) {
    console.error('Системная ошибка:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}