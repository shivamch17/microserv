import axios from 'axios';

export async function sendMail(payload: any) {
  const response = await axios.post(
    'https://api.brevo.com/v3/smtp/email',
    payload,
    {
      headers: {
        'api-key': process.env.BREVO_API_KEY!,
        'content-type': 'application/json'
      }
    }
  );

  return response.data;
}