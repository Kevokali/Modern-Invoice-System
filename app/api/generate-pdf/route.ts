import { NextRequest, NextResponse } from 'next/server'
import puppeteer from 'puppeteer'

export async function POST(request: NextRequest) {
  try {
    console.log('PDF generation request received')
    
    const body = await request.json()
    const { html } = body

    if (!html) {
      console.error('No HTML content provided')
      return NextResponse.json(
        { error: 'HTML content is required' },
        { status: 400 }
      )
    }

    console.log('Launching Puppeteer...')
    // Launch Puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    })
    
    console.log('Puppeteer launched')

    console.log('Creating new page...')
    const page = await browser.newPage()

    // Set the HTML content
    console.log('Setting HTML content...')
    await page.setContent(html, {
      waitUntil: 'networkidle0',
    })

    console.log('Generating PDF...')
    // Generate PDF
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0',
        right: '0',
        bottom: '0',
        left: '0',
      },
    })

    console.log('PDF generated, size:', pdf.length)
    await browser.close()

    console.log('Returning PDF response')
    // Return PDF as response
    return new NextResponse(pdf, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="invoice.pdf"',
      },
    })
  } catch (error) {
    console.error('Error generating PDF:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: `Failed to generate PDF: ${errorMessage}` },
      { status: 500 }
    )
  }
}
