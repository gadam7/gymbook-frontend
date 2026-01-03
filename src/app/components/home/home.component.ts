import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GymClassService } from '../../services/gym-class.service';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  private gymClassService = inject(GymClassService);
  private bookingService = inject(BookingService);
  private authService = inject(AuthService);
  private router = inject(Router);

  classes: any[] = [];
  loading:  boolean = true;
  error:  string = '';
  bookingInProgress: number | null = null;

  ngOnInit() {
    this.loadClasses();
  }

  loadClasses() {
    this.gymClassService.getAllClasses().subscribe({
      next: (data:  any) => {
        this.classes = data;
        this. loading = false;
        console.log('Classes loaded:', data);
      },
      error: (err: any) => {
        this.error = 'Failed to load classes';
        this.loading = false;
        console.error('Error loading classes:', err);
      }
    });
  }

  bookClass(classId: number) {
    // Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      alert('Please login first to book a class! ');
      this.router.navigate(['/login']);
      return;
    }

    this.bookingInProgress = classId;

    this.bookingService.createBooking(classId).subscribe({
      next: (response) => {
        alert('✅ Class booked successfully!');
        console.log('Booking successful:', response);
        this.bookingInProgress = null;
        // Reload classes to update available spots
        this.loadClasses();
      },
      error: (err) => {
        this.bookingInProgress = null;
        const errorMessage = err.error?.message || 'Failed to book class.  Please try again.';
        alert('❌ ' + errorMessage);
        console.error('Booking error:', err);
      }
    });
  }

  isBooking(classId: number): boolean {
    return this.bookingInProgress === classId;
  }
}
