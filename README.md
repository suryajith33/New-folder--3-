# Distributor Aggregator Platform

A React-based demo application showcasing a distributor aggregator platform with role-based access control, lead management, and commission tracking.

## Features

### 🔑 Authentication
- Simple login system with hardcoded users
- Role-based access control (Distributor vs Admin)

### 📱 Distributor Views
- **Dashboard**: Performance summary with total leads and commission
- **Submit Lead**: Form to add new customer leads
- **Lead Tracking**: Table view of all submitted leads with status
- **Commissions**: Detailed commission breakdown and calculations

### 🖥️ Admin Views
- **Distributor Management**: Manage distributor status and view performance
- **Lead Oversight**: Review and approve/reject leads from all distributors
- **Product Catalog**: Manage product commission rates
- **Payout Management**: Track payout history

## Demo Credentials

### Distributor Account
- **Username**: `distributor1`
- **Password**: `pass123`
- **Role**: Distributor

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: Admin

## Demo Flow

1. **Login as Distributor**:
   - Use credentials: `distributor1` / `pass123`
   - Navigate to "Submit Lead"
   - Add a new lead for "Ramesh" with Loan product
   - Check "Lead Tracking" to see the pending lead

2. **Switch to Admin**:
   - Logout and login as admin: `admin` / `admin123`
   - Go to "Lead Oversight"
   - Find Ramesh's loan lead and change status to "Approved"

3. **Back to Distributor**:
   - Logout and login as distributor again
   - Check "Lead Tracking" - Ramesh's lead is now approved
   - View "Commissions" - commission is now calculated and displayed

## Technology Stack

- **React 18** - Frontend framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management
- **Mock Data** - No backend required

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser**:
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Login.js                 # Authentication component
│   ├── Sidebar.js               # Navigation sidebar
│   ├── distributor/
│   │   └── DistributorDashboard.js  # Distributor views
│   └── admin/
│       └── AdminDashboard.js    # Admin views
├── App.js                       # Main app with routing and context
├── index.js                     # React entry point
└── index.css                    # Tailwind CSS imports
```

## Mock Data Structure

The application uses mock data stored in React state:

- **Distributors**: List of distributor information
- **Leads**: Customer leads with status tracking
- **Products**: Product catalog with commission rates
- **Payouts**: Payout history for distributors

## Key Features Demonstrated

1. **Role-based Routing**: Different navigation and views based on user role
2. **Real-time Updates**: Changes reflect immediately across components
3. **Form Handling**: Lead submission with validation
4. **Data Management**: CRUD operations on mock data
5. **Responsive Design**: Works on desktop and mobile devices
6. **Modern UI**: Clean, professional interface with Tailwind CSS

## Customization

- **Add New Products**: Modify the `products` array in `App.js`
- **Change Commission Rates**: Edit the `commissionRate` values
- **Add More Users**: Extend the `users` object in the login function
- **Modify Mock Data**: Update the initial state in `App.js`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This is a demo application for educational purposes.
