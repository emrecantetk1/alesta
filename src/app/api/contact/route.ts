import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  dates: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // Resend ile mail gönderimi (API key ayarlandıktan sonra aktif edilecek)
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "website@alestaotel.com",
    //   to: "info@alestaotel.com",
    //   subject: `Yeni İletişim Mesajı - ${data.name}`,
    //   html: `<p>İsim: ${data.name}</p><p>Email: ${data.email}</p><p>Telefon: ${data.phone || "-"}</p><p>Tarihler: ${data.dates || "-"}</p><p>Mesaj: ${data.message}</p>`,
    // });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
