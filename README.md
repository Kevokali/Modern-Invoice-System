# Modern Invoice System - Next.js

A beautiful, modern web-based invoice system built with Next.js, React, and TypeScript.

## Features

- **Modern Design**: Clean, professional layout with gradient background
- **Logo Placement**: Dedicated logo section in the header (top left)
- **Company & Client Information**: Clear sections for billing details
- **Itemized List**: Add, remove, and edit invoice items dynamically
- **Automatic Calculations**: Real-time calculation of subtotals, tax, and grand total
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Print Ready**: Optimized for printing and PDF export
- **TypeScript**: Full type safety
- **React State Management**: Efficient state handling with React hooks

## Design Elements

### Logo Placement
- Located in the **top left** of the invoice header
- Includes a placeholder SVG icon that you can replace with your own logo
- Logo section is flexible and can accommodate images or text logos

### Billing Information
- **From Section**: Your company information (left side)
- **Bill To Section**: Client information (right side)
- Both sections include name, address, email, and phone fields

### Invoice Details
- Invoice number, date, due date, and payment terms
- Displayed in a highlighted section for easy reference
- Dates are automatically set (invoice date = today, due date = 30 days)

### Description & Items
- Itemized table with:
  - **Description**: Item/service description
  - **Quantity**: Number of units
  - **Unit Price**: Price per unit
  - **Total**: Automatically calculated
- Add/remove items dynamically
- Real-time total calculations

### Totals Section
- Subtotal
- Tax rate (customizable)
- Tax amount
- Grand total (highlighted)

### Notes Section
- Space for payment terms, additional notes, or special instructions
- Editable textarea

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Customize Company Information**: 
   - Edit the company name, address, email, and phone in `app/page.tsx`
   - Replace the logo placeholder with your own logo image

2. **Edit Client Information**: 
   - Update the "Bill To" section with client details in `app/page.tsx`

3. **Add/Edit Items**:
   - Click "+ Add Item" to add new line items
   - Edit description, quantity, and price directly in the table
   - Totals calculate automatically
   - Click "×" to remove items

4. **Adjust Tax Rate**: 
   - Change the tax rate percentage in the totals section
   - Tax amount updates automatically

5. **Add Notes**: 
   - Type payment terms or additional information in the notes section

6. **Print or Download**:
   - Click "Print Invoice" to print or save as PDF
   - Click "Download PDF" (uses browser's print to PDF)

## Customization

### Replace Logo

Edit the logo section in `app/page.tsx`:

```tsx
<div className={styles.logoPlaceholder}>
  <Image src="/your-logo.png" alt="Your Company Logo" width={60} height={60} />
  <span className={styles.logoText}>Your Company Name</span>
</div>
```

### Change Colors

Edit the CSS variables in `app/globals.css`:

```css
:root {
  --primary-color: #6366f1;  /* Main brand color */
  --secondary-color: #8b5cf6; /* Secondary color */
  /* ... other colors */
}
```

### Modify Layout

All sections are clearly defined in `app/page.tsx` with CSS modules for easy customization.

## Project Structure

```
INVOICE SYSTEM/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main invoice page component
│   ├── page.module.css     # Component-specific styles
│   └── globals.css          # Global styles and CSS variables
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## Technology Stack

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type safety
- **CSS Modules**: Scoped styling
- **Inter Font**: Modern typography

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

Potential features you could add:
- Save invoice data to localStorage or database
- Export to PDF using libraries like `react-pdf` or `jsPDF`
- Multiple invoice templates
- Invoice numbering system with auto-increment
- Client database integration
- Email invoice functionality
- Invoice history and management
- User authentication
- Multi-currency support

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

---

**Enjoy your modern invoice system built with Next.js!** 🎉
