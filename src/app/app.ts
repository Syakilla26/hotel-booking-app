import { Component } from '@angular/core';
import { RoomListComponent } from './room-list/room-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RoomListComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'hotel-booking';
}
