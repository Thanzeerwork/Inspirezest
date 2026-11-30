import { NextResponse } from "next/server";
import { addEnquiry } from "@/lib/cms";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      fname?: string;
      lname?: string;
      email?: string;
      phone?: string;
      service?: string;
      message?: string;
    };

    const fname = (body.fname || "").trim();
    const email = (body.email || "").trim();
    if (!fname || !email) {
      return NextResponse.json(
        { error: "First name and email address are required." },
        { status: 400 }
      );
    }

    const enquiry = await addEnquiry({
      fname,
      lname: (body.lname || "").trim(),
      email,
      phone: (body.phone || "").trim(),
      service: (body.service || "Web Development").trim(),
      message: (body.message || "").trim(),
    });

    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to submit enquiry." }, { status: 500 });
  }
}
