
// countdown.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
// import { SessionTimerService } from '@services/timeout.service';
import { Subscription } from 'rxjs';
// import { SessionTimerService } from './session-timer.service';

@Component({
  selector: 'app-count-down',
  templateUrl: './count-down.component.html',
  styleUrls: ['./count-down.component.scss']
})

export class CountDownComponent {
  minutes = 0;
  seconds = 0;
  display = true;
  private sub!: Subscription;

  // constructor(private timeoutService: SessionTimerService) {}

  ngOnInit(): void {
    // this.sub = this.timeoutService.timeLeft$.subscribe((t) => {
    //   this.minutes = Math.floor(t / 60);
    //   this.seconds = t % 60;
    // });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
