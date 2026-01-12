'use client'

import React, { useState, useEffect } from 'react'
import styles from './page.module.css'

interface InvoiceItem {
  id: string
  description: string
  quantity: number
  price: number
  isHeading?: boolean
  isSubheading?: boolean
  parentId?: string
}

interface CompanyInfo {
  name: string
  address: string
  cityState: string
  email: string
  phone: string
}

interface ClientInfo {
  name: string
  address: string
  cityState: string
  email: string
  phone: string
}

export default function Home() {
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'Web Development Services', quantity: 10, price: 150.00 },
    { id: '2', description: 'Design Services', quantity: 5, price: 200.00 },
  ])
  const [taxRate, setTaxRate] = useState(10)
  const [paidAmount, setPaidAmount] = useState(0)
  const [currency, setCurrency] = useState<'USD' | 'KSH'>('USD')
  const [showDueDate, setShowDueDate] = useState(true)
  const [logo, setLogo] = useState<string | null>(null)
  const [notes, setNotes] = useState('Thank you for your business! Payment is due within 30 days of invoice date.')
  const [invoiceDate, setInvoiceDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [invoiceNumber, setInvoiceNumber] = useState('#INV-2024-001')
  const [paymentTerms, setPaymentTerms] = useState('Net 30 | Paid via Mpesa')
  const [showMpesa, setShowMpesa] = useState(true)
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    name: 'Your Company Name',
    address: '',
    cityState: 'Nairobi, Kenya',
    email: 'engvoke@gmail.com',
    phone: '+254724318328'
  })
  
  const [clientInfo, setClientInfo] = useState<ClientInfo>({
    name: 'Client Company Name',
    address: '456 Client Avenue',
    cityState: 'City, State 67890',
    email: 'client@email.com',
    phone: '+1 (555) 987-6543'
  })

  useEffect(() => {
    const today = new Date()
    const due = new Date(today)
    due.setDate(due.getDate() + 30)
    
    setInvoiceDate(formatDate(today))
    setDueDate(formatDate(due))
  }, [])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  const formatCurrency = (amount: number) => {
    const currencyCode = currency === 'KSH' ? 'KES' : 'USD'
    const locale = currency === 'KSH' ? 'en-KE' : 'en-US'
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogo(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const openWhatsApp = () => {
    window.open(`https://wa.me/254724318328`, '_blank')
  }

  const openEmail = () => {
    window.location.href = `mailto:engvoke@gmail.com`
  }

  const calculateRowTotal = (quantity: number, price: number) => {
    return quantity * price
  }

  const subtotal = items.reduce((sum, item) => {
    if (item.isHeading) return sum
    return sum + calculateRowTotal(item.quantity, item.price)
  }, 0)
  const taxAmount = subtotal * (taxRate / 100)
  const grandTotal = subtotal + taxAmount
  const balanceDue = grandTotal - paidAmount

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      price: 0,
      isHeading: false,
      isSubheading: false
    }
    setItems([...items, newItem])
  }

  const addHeading = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 0,
      price: 0,
      isHeading: true
    }
    setItems([...items, newItem])
  }

  const addSubheading = (parentId: string) => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      price: 0,
      isSubheading: true,
      parentId: parentId
    }
    setItems([...items, newItem])
  }

  const removeItem = (id: string) => {
    // If removing a heading, also remove all its subheadings
    const itemToRemove = items.find(item => item.id === id)
    if (itemToRemove?.isHeading) {
      setItems(items.filter(item => item.id !== id && item.parentId !== id))
    } else {
      setItems(items.filter(item => item.id !== id))
    }
  }

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const printInvoice = () => {
    window.print()
  }

  const downloadPDF = async (e?: React.MouseEvent) => {
    e?.preventDefault()
    e?.stopPropagation()
    
    if (isGeneratingPDF) {
      console.log('PDF generation already in progress')
      return
    }

    try {
      setIsGeneratingPDF(true)
      console.log('Download PDF clicked - function called')
      
      // Get the invoice wrapper element using data attribute (works with CSS modules)
      const invoiceElement = document.querySelector('[data-invoice-wrapper="true"]') as HTMLElement
      
      if (!invoiceElement) {
        console.error('Invoice element not found')
        alert('Invoice element not found. Please refresh the page and try again.')
        setIsGeneratingPDF(false)
        return
      }
      
      console.log('Invoice element found', invoiceElement)

      // Clone the element to avoid modifying the original
      const clonedElement = invoiceElement.cloneNode(true) as HTMLElement

      // Hide settings panel and action buttons in the clone using data attributes or class contains
      const settingsPanel = clonedElement.querySelector('[class*="settingsPanel"]')
      const footerActions = clonedElement.querySelector('[class*="footerActions"]')
      const contactButtons = clonedElement.querySelector('[class*="contactButtons"]')
      const btnAddItem = clonedElement.querySelector('[class*="btnAddItem"]')
      const removeButtons = clonedElement.querySelectorAll('[class*="btnRemove"]')

      if (settingsPanel) settingsPanel.remove()
      if (footerActions) footerActions.remove()
      if (contactButtons) contactButtons.remove()
      if (btnAddItem) btnAddItem.remove()
      removeButtons.forEach(btn => btn.remove())

      // Get all styles from the document
      const styles = Array.from(document.styleSheets)
        .map(styleSheet => {
          try {
            return Array.from(styleSheet.cssRules)
              .map(rule => rule.cssText)
              .join('\n')
          } catch (e) {
            // Handle CORS or other errors
            return ''
          }
        })
        .join('\n')

      // Create full HTML document
      const htmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <style>
              ${styles}
              @page {
                size: A4;
                margin: 0;
              }
              body {
                margin: 0;
                padding: 15px;
                background: white;
              }
              .invoiceWrapper {
                margin: 0;
                padding: 15px;
                box-shadow: none;
                border-radius: 0;
              }
              .btnAddItem,
              .btnRemove,
              .footerActions,
              .settingsPanel,
              .contactButtons {
                display: none !important;
              }
              .itemsTable input {
                border: none;
                background: transparent;
                padding: 0;
              }
              .invoiceNumberInput,
              .companyNameInput,
              .companyNameInputBelow,
              .clientNameInput,
              .infoInput,
              .detailInput,
              .taxInput,
              .paidInput,
              .companyLocationInput,
              .companyContactInput {
                border: none;
                background: transparent;
                padding: 0;
                box-shadow: none;
              }
            </style>
          </head>
          <body>
            ${clonedElement.outerHTML}
          </body>
        </html>
      `

      console.log('Sending request to API...')
      
      // Send to API route
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ html: htmlContent }),
      })

      console.log('Response status:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('API error:', errorText)
        throw new Error(`Failed to generate PDF: ${errorText}`)
      }

      console.log('Creating blob...')
      // Create blob and download
      const blob = await response.blob()
      console.log('Blob created, size:', blob.size)
      
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `invoice-${invoiceNumber.replace('#', '')}.pdf`
      document.body.appendChild(a)
      a.click()
      setTimeout(() => {
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
      }, 100)
      
      console.log('PDF download initiated')
      setIsGeneratingPDF(false)
    } catch (error) {
      console.error('Error generating PDF:', error)
      setIsGeneratingPDF(false)
      alert(`Failed to generate PDF: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.invoiceWrapper} data-invoice-wrapper="true">
        {/* Settings Panel */}
        <div className={styles.settingsPanel}>
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              <span>Currency:</span>
              <select 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value as 'USD' | 'KSH')}
                className={styles.currencySelect}
              >
                <option value="USD">USD ($)</option>
                <option value="KSH">KSH (KES)</option>
              </select>
            </label>
          </div>
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              <input
                type="checkbox"
                checked={showDueDate}
                onChange={(e) => setShowDueDate(e.target.checked)}
                className={styles.checkbox}
              />
              <span>Show Due Date</span>
            </label>
          </div>
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              <input
                type="checkbox"
                checked={showMpesa}
                onChange={(e) => setShowMpesa(e.target.checked)}
                className={styles.checkbox}
              />
              <span>Show Mpesa Payment</span>
            </label>
          </div>
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              <span>Upload Logo:</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className={styles.fileInput}
              />
            </label>
          </div>
        </div>

        {/* Header Section with Logo */}
        <header className={styles.invoiceHeader}>
          <div className={styles.logoSection}>
            <div className={styles.logoPlaceholder}>
              {logo ? (
                <img src={logo} alt="Company Logo" className={styles.logoImage} />
              ) : (
                <>
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="60" rx="8" fill="#0B2545"/>
                    <path d="M20 20L30 30L40 20M20 40L30 30L40 40" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                  <span className={styles.logoText}>Your Logo</span>
                </>
              )}
            </div>
            <div className={styles.companyDetailsBelowLogo}>
              <input
                type="text"
                className={styles.companyNameInputBelow}
                value={companyInfo.name}
                onChange={(e) => setCompanyInfo({ ...companyInfo, name: e.target.value })}
                placeholder="Your Company Name"
              />
              <div className={styles.identityLine}>
                Built-in Technology Expertise | Geospatial Specialist by Profession
              </div>
              <div className={styles.companyContactInfo}>
                <input
                  type="text"
                  className={styles.companyLocationInput}
                  value={companyInfo.cityState}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, cityState: e.target.value })}
                  placeholder="Nairobi, Kenya"
                />
                <input
                  type="email"
                  className={styles.companyContactInput}
                  value={companyInfo.email}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, email: e.target.value })}
                  placeholder="engvoke@gmail.com"
                />
                <input
                  type="tel"
                  className={styles.companyContactInput}
                  value={companyInfo.phone}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, phone: e.target.value })}
                  placeholder="+254724318328"
                />
              </div>
            </div>
          </div>
          <div className={styles.invoiceTitle}>
            <h1>INVOICE</h1>
            <input
              type="text"
              className={styles.invoiceNumberInput}
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
              placeholder="#INV-2024-001"
            />
          </div>
        </header>

        {/* Client Information */}
        <section className={styles.infoSection}>
          <div className={styles.clientInfo}>
            <h3>Bill To</h3>
            <div className={styles.infoBlock}>
              <input
                type="text"
                className={styles.clientNameInput}
                value={clientInfo.name}
                onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                placeholder="Client Company Name"
              />
              <input
                type="text"
                className={styles.infoInput}
                value={clientInfo.address}
                onChange={(e) => setClientInfo({ ...clientInfo, address: e.target.value })}
                placeholder="Street Address"
              />
              <input
                type="text"
                className={styles.infoInput}
                value={clientInfo.cityState}
                onChange={(e) => setClientInfo({ ...clientInfo, cityState: e.target.value })}
                placeholder="City, State ZIP"
              />
              <input
                type="email"
                className={styles.infoInput}
                value={clientInfo.email}
                onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                placeholder="Email: client@email.com"
              />
              <input
                type="tel"
                className={styles.infoInput}
                value={clientInfo.phone}
                onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                placeholder="Phone: +1 (555) 987-6543"
              />
            </div>
          </div>
        </section>

        {/* Invoice Details */}
        <section className={styles.invoiceDetails}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Invoice Date:</span>
            <span className={styles.detailValue}>{invoiceDate}</span>
          </div>
          {showDueDate && (
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Due Date:</span>
              <span className={styles.detailValue}>{dueDate}</span>
            </div>
          )}
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Payment Terms:</span>
            <input
              type="text"
              className={styles.detailInput}
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(e.target.value)}
              placeholder="Net 30"
            />
          </div>
        </section>

        {/* Items Table */}
        <section className={styles.itemsSection}>
          <table className={styles.itemsTable}>
            <thead>
              <tr>
                <th className={styles.colDescription}>Description</th>
                <th className={styles.colQuantity}>Quantity</th>
                <th className={styles.colPrice}>Unit Price</th>
                <th className={styles.colTotal}>Total</th>
                <th className={styles.colActions}></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const isHeading = item.isHeading
                const isSubheading = item.isSubheading
                const subheadings = items.filter(i => i.parentId === item.id)
                
                return (
                  <React.Fragment key={item.id}>
                    {isHeading ? (
                      <>
                        <tr className={`${styles.itemRow} ${styles.headingRow}`}>
                          <td className={styles.colDescription} colSpan={5}>
                            <div className={styles.headingContent}>
                              <input
                                type="text"
                                className={styles.headingInput}
                                placeholder="Service Category (e.g., Web Development)"
                                value={item.description}
                                onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                              />
                              <div className={styles.headingActions}>
                                <button
                                  className={styles.btnAddSubheading}
                                  onClick={() => addSubheading(item.id)}
                                  title="Add sub-item"
                                >
                                  + Sub-item
                                </button>
                                <button
                                  className={styles.btnRemove}
                                  onClick={() => removeItem(item.id)}
                                  title="Remove category"
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                        {subheadings.map((subitem) => (
                          <tr key={subitem.id} className={`${styles.itemRow} ${styles.subheadingRow}`}>
                            <td className={styles.colDescription}>
                              <span className={styles.subheadingIndicator}>└─</span>
                              <input
                                type="text"
                                className={styles.itemDescription}
                                placeholder="Service item (e.g., Web Hosting)"
                                value={subitem.description}
                                onChange={(e) => updateItem(subitem.id, 'description', e.target.value)}
                              />
                            </td>
                            <td className={styles.colQuantity}>
                              <input
                                type="number"
                                className={styles.itemQuantity}
                                placeholder="0"
                                value={subitem.quantity}
                                min="0"
                                step="1"
                                onChange={(e) => updateItem(subitem.id, 'quantity', parseFloat(e.target.value) || 0)}
                              />
                            </td>
                            <td className={styles.colPrice}>
                              <input
                                type="number"
                                className={styles.itemPrice}
                                placeholder="0.00"
                                value={subitem.price}
                                min="0"
                                step="0.01"
                                onChange={(e) => updateItem(subitem.id, 'price', parseFloat(e.target.value) || 0)}
                              />
                            </td>
                            <td className={styles.colTotal}>
                              <span className={styles.itemTotal}>
                                {formatCurrency(calculateRowTotal(subitem.quantity, subitem.price))}
                              </span>
                            </td>
                            <td className={styles.colActions}>
                              <button
                                className={styles.btnRemove}
                                onClick={() => removeItem(subitem.id)}
                              >
                                ×
                              </button>
                            </td>
                          </tr>
                        ))}
                      </>
                    ) : !isSubheading ? (
                      <tr key={item.id} className={styles.itemRow}>
                        <td className={styles.colDescription}>
                          <input
                            type="text"
                            className={styles.itemDescription}
                            placeholder="Item description"
                            value={item.description}
                            onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                          />
                        </td>
                        <td className={styles.colQuantity}>
                          <input
                            type="number"
                            className={styles.itemQuantity}
                            placeholder="0"
                            value={item.quantity}
                            min="0"
                            step="1"
                            onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                          />
                        </td>
                        <td className={styles.colPrice}>
                          <input
                            type="number"
                            className={styles.itemPrice}
                            placeholder="0.00"
                            value={item.price}
                            min="0"
                            step="0.01"
                            onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                          />
                        </td>
                        <td className={styles.colTotal}>
                          <span className={styles.itemTotal}>
                            {formatCurrency(calculateRowTotal(item.quantity, item.price))}
                          </span>
                        </td>
                        <td className={styles.colActions}>
                          <button
                            className={styles.btnRemove}
                            onClick={() => removeItem(item.id)}
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    ) : null}
                  </React.Fragment>
                )
              })}
            </tbody>
          </table>
          <div className={styles.addItemButtons}>
            <button className={styles.btnAddItem} onClick={addItem}>
              + Add Item
            </button>
            <button className={styles.btnAddHeading} onClick={addHeading}>
              + Add Category
            </button>
          </div>
        </section>

        {/* Totals Section */}
        <section className={styles.totalsSection}>
          <div className={styles.totalsWrapper}>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Subtotal:</span>
              <span className={styles.totalValue}>{formatCurrency(subtotal)}</span>
            </div>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Tax Rate:</span>
              <span className={styles.totalValue}>
                <input
                  type="number"
                  id="tax-rate"
                  value={taxRate}
                  min="0"
                  max="100"
                  step="0.1"
                  onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                  className={styles.taxInput}
                />
                %
              </span>
            </div>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Tax Amount:</span>
              <span className={styles.totalValue}>{formatCurrency(taxAmount)}</span>
            </div>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Total:</span>
              <span className={styles.totalValue}>{formatCurrency(grandTotal)}</span>
            </div>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Paid Amount:</span>
              <span className={styles.totalValue}>
                <input
                  type="number"
                  value={paidAmount}
                  min="0"
                  step="0.01"
                  onChange={(e) => setPaidAmount(parseFloat(e.target.value) || 0)}
                  className={styles.paidInput}
                />
              </span>
            </div>
            <div className={`${styles.totalRow} ${styles.totalFinal} ${balanceDue <= 0 ? styles.paidFull : ''}`}>
              <span className={styles.totalLabel}>Balance Due:</span>
              <span className={styles.totalValue}>{formatCurrency(balanceDue)}</span>
            </div>
          </div>
        </section>

        {/* Mpesa Payment Section */}
        {showMpesa && (
          <section className={styles.mpesaSection}>
            <div className={styles.mpesaCard}>
              <div className={styles.mpesaContent}>
                <div className={styles.mpesaIcon}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="32" height="32" rx="8" fill="white"/>
                    <path d="M16 8C11.582 8 8 11.582 8 16C8 20.418 11.582 24 16 24C20.418 24 24 20.418 24 16C24 11.582 20.418 8 16 8ZM16 22C12.686 22 10 19.314 10 16C10 12.686 12.686 10 16 10C19.314 10 22 12.686 22 16C22 19.314 19.314 22 16 22Z" fill="#00A859"/>
                    <path d="M16 12L13 16H16V20H19V16H22L16 12Z" fill="#00A859"/>
                  </svg>
                </div>
                <div className={styles.mpesaInfo}>
                  <h3>Pay with M-Pesa</h3>
                  <div className={styles.mpesaDetails}>
                    <div className={styles.mpesaDetailItem}>
                      <span className={styles.mpesaLabel}>Business Number:</span>
                      <span className={styles.mpesaValue}>0724318328</span>
                    </div>
                    <div className={styles.mpesaDetailItem}>
                      <span className={styles.mpesaLabel}>Amount:</span>
                      <span className={styles.mpesaAmount}>{formatCurrency(balanceDue)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Notes Section */}
        <section className={styles.notesSection}>
          <h3>Notes</h3>
          <textarea
            id="notes"
            placeholder="Payment terms, additional notes, or special instructions..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={styles.notesTextarea}
          />
        </section>

        {/* Footer */}
        <footer className={styles.invoiceFooter}>
          <div className={styles.contactSection}>
            <p className={styles.contactTitle}>Get in Touch</p>
            <div className={styles.contactButtons}>
              <button className={styles.whatsappBtn} onClick={openWhatsApp}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Chat on WhatsApp
              </button>
              <button className={styles.emailBtn} onClick={openEmail}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                engvoke@gmail.com
              </button>
            </div>
          </div>
          <p className={styles.footerText}>Thank you for your business!</p>
          <div className={styles.footerActions}>
            <button className={styles.btnPrimary} onClick={printInvoice}>
              Print Invoice
            </button>
            <button 
              className={styles.btnSecondary} 
              onClick={downloadPDF}
              disabled={isGeneratingPDF}
            >
              {isGeneratingPDF ? 'Generating PDF...' : 'Download PDF'}
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}
