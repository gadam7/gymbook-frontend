# 💪 GymBook Frontend

A modern, responsive gym class booking application built with Angular 19 and TypeScript.

## 🎯 Features

- ✅ User authentication (Login/Register)
- ✅ Browse available gym classes
- ✅ Real-time class booking system
- ✅ View available spots
- ✅ Beautiful black & yellow UI theme
- ✅ Responsive design
- ✅ JWT token-based authentication

## 🛠️ Technologies Used

- **Angular 19** - Frontend framework
- **TypeScript** - Programming language
- **RxJS** - Reactive programming
- **HttpClient** - API communication
- **CSS3** - Styling with gradients and animations

## 📋 Prerequisites

Before running this project, make sure you have: 

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **Angular CLI** (`npm install -g @angular/cli`)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/gadam7/gymbook-frontend.git
cd gymbook-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Backend URL

The app connects to the backend at `http://localhost:8080` by default.

If your backend runs on a different URL, update these files:
- `src/app/services/auth.service.ts`
- `src/app/services/gym-class.service.ts`
- `src/app/services/booking.service.ts`

### 4. Run the application

```bash
ng serve
```

Navigate to `http://localhost:4200/`

The application will automatically reload if you change any source files.

## 🔗 Backend Repository

This frontend connects to the GymBook Backend API: 

👉 **[GymBook Backend Repository](https://github.com/gadam7/gymbook-backend)**

Make sure the backend is running on `http://localhost:8080` before using this app.

## 📱 Application Structure

```
src/
├── app/
│   ├── components/
│   │   ├── home/          # Home page with class listings
│   │   ├── login/         # Login page
│   │   └── navbar/        # Navigation bar
│   ├── services/
│   │   ├── auth.service.ts        # Authentication service
│   │   ├── gym-class.service.ts   # Gym class API service
│   │   └── booking.service.ts     # Booking API service
│   └── app.routes.ts      # Application routes
└── styles. css             # Global styles
```

## 🎨 Features Breakdown

### Authentication
- Email-based login system
- JWT token storage in localStorage
- Automatic token inclusion in API requests
- User session management

### Class Browsing
- Grid layout of available gym classes
- Real-time availability updates
- Class details (instructor, duration, difficulty, schedule)
- Visual indicators for fully booked classes

### Booking System
- One-click booking
- Login requirement check
- Success/error feedback
- Automatic spot count updates

## 🧪 Testing

To run unit tests: 

```bash
ng test
```

## 🏗️ Build

To build the project for production: 

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## 📦 Future Enhancements

- [ ] My Bookings page
- [ ] User registration page
- [ ] Admin dashboard
- [ ] Class search and filters
- [ ] User profile management
- [ ] Booking cancellation
- [ ] Email notifications

## 👨‍💻 Author

**George Adamidis**
- GitHub: [@gadam7](https://github.com/gadam7)

## 📄 License

This project is open source and available under the MIT License. 

## 🙏 Acknowledgments

- Built as a full-stack project to demonstrate Angular + Spring Boot integration
- Designed with modern UI/UX principles
- Inspired by real-world gym booking systems

---

**Made with 💛🖤 and lots of coffee ☕**