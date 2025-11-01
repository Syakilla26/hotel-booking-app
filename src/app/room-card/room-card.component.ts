import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Room {
  id: string; 
  name: string;
  type: string;
  price: number;
  available: boolean;
}

@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './room-card.component.html',
  styleUrls: ['./room-card.component.css']
})
export class RoomCardComponent {
  @Input() room!: Room;
  @Output() bookRoom = new EventEmitter<Room>();

  /** Emit the selected room to parent component */
  selectRoom() {
    if (this.room.available) {
      this.bookRoom.emit(this.room);
    }
  }
}

