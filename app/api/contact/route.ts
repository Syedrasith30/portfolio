import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validate inputs
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Return the mailto data for client-side handling
    const mailtoData = {
      to: "syedrasith1991@gmail.com",
      subject: `Portfolio Contact: ${subject}`,
      body: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    }

    return NextResponse.json({ success: true, mailtoData })
  } catch (error) {
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 })
  }
}
