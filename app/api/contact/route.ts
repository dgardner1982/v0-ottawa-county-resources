import { NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"
import { guardFormSubmission, singleLine } from "@/lib/form-security"

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(320),
  message: z.string().trim().min(1).max(4000),
  organization: z.enum(["Recovery Alliance", "OSAP"]).optional(),
})

export async function POST(request: Request) {
  try {
    const guard = await guardFormSubmission(request, "contact")
    if (!guard.ok) return guard.response

    const result = contactSchema.safeParse(guard.body)

    if (!result.success) {
      return NextResponse.json({ error: "Please complete all fields with valid information." }, { status: 400 })
    }

    const { name, email, message, organization = "Recovery Alliance" } = result.data
    const resend = new Resend(process.env.RESEND_API_KEY)

    const { error } = await resend.emails.send({
      from: "Ottawa County Resources <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL ?? "dgardnerjr36@outlook.com"],
      replyTo: email,
      subject: `${organization} inquiry from ${singleLine(name)}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    })

    if (error) {
      console.error("[v0] Resend submission failed:", error)
      return NextResponse.json({ error: "We could not send your message. Please try again." }, { status: 502 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Contact submission failed:", error)
    return NextResponse.json({ error: "We could not send your message. Please try again." }, { status: 500 })
  }
}
