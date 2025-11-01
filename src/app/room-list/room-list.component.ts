import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoomService } from '../services/room.service';
import { RoomCardComponent } from '../room-card/room-card.component';

declare var bootstrap: any;

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RoomCardComponent],
  templateUrl: './room-list.component.html',
  styleUrls: ['./room-list.component.css']
})
export class RoomListComponent implements OnInit {

  rooms: any[] = [];
  filteredRooms: any[] = [];
  selectedType: string = '';

  // UI State
  loading = false;
  error = false;

  // Booking State
  selectedRoom: any = null;
  guestName = '';
  checkInDate = '';
  checkOutDate = '';

  constructor(private roomService: RoomService) {}

  ngOnInit() {
    this.loadFromLocalStorage();  // Show saved state first
    this.loadRooms();            // Then sync with API
  }

  loadRooms() {
    this.loading = true;
    this.error = false;

    this.roomService.getRooms().subscribe({
      next: (data: any[]) => {
        this.rooms = data;
        this.saveToLocalStorage(); // keep data updated locally
        this.filterRooms();
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  saveToLocalStorage() {
    localStorage.setItem('rooms', JSON.stringify(this.rooms));
  }

  loadFromLocalStorage() {
    const data = localStorage.getItem('rooms');
    if (data) {
      this.rooms = JSON.parse(data);
      this.filterRooms();
    }
  }

  filterRooms() {
    if (!this.selectedType) {
      this.filteredRooms = [...this.rooms];
    } else {
      const type = this.selectedType.toLowerCase();
      this.filteredRooms = this.rooms.filter(r =>
        r.type.toLowerCase() === type
      );
    }
  }

  selectRoom(room: any) {
    this.selectedRoom = room;
    const modal = new bootstrap.Modal(
      document.getElementById('bookingModal')
    );
    modal.show();
  }

  bookRoom() {
    if (!this.guestName || !this.checkInDate || !this.checkOutDate) {
      alert('⚠ Please fill all fields!');
      return;
    }

    // Update UI instantly
    this.selectedRoom.available = false;
    this.saveToLocalStorage();
    this.filterRooms();

    // Close modal
    const modalEl: any = document.getElementById('bookingModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();

    // Show toast
    const toastEl = document.getElementById('successToast');
    const toast = new bootstrap.Toast(toastEl);
    toast.show();

    // Update API in background
    this.roomService.updateRoom(this.selectedRoom.id, this.selectedRoom)
      .subscribe(() => {
        this.loadRooms();
      });

    // Reset form
    this.guestName = '';
    this.checkInDate = '';
       this.checkOutDate = '';
  }
}


