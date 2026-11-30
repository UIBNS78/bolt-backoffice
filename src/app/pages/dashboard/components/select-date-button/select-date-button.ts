import { Component, input, InputSignal, output, OutputEmitterRef, signal, ViewChild, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodayYesterdayTomorrowPipe } from '@shared/pipes/today-yesterday.pipe';
import { addDays, isToday } from 'date-fns';
import { ButtonModule } from 'primeng/button';
import { ButtonGroupModule } from 'primeng/buttongroup';
import { DatePickerModule } from 'primeng/datepicker';
import { Popover, PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-select-date-button',
  imports: [
    ButtonGroupModule,
    ButtonModule,
    DatePickerModule,
    PopoverModule,
    TodayYesterdayTomorrowPipe,
    FormsModule
  ],
  templateUrl: './select-date-button.html',
  styleUrl: './select-date-button.css',
})
export class SelectDateButton {
  // vars
  @ViewChild("datepicker") datepicker!: Popover;
  
  disabled: InputSignal<boolean> = input(false);
  
  protected selectedDate: WritableSignal<Date> = signal(new Date());
  protected today: Date = new Date();
  
  selectedDateChange: OutputEmitterRef<Date> = output<Date>();

  handleSelectDate(date: Date): void {
    this.selectedDate.set(date);
    this.datepicker.hide();
    this.selectedDateChange.emit(date);
  }

  handleNextDay(): void {
    if (this.selectedDate() >= this.today) {
      return;
    }
    
    const nextDay = addDays(this.selectedDate(), 1);
    this.handleSelectDate(nextDay);
  }

  handlePreviousDay(): void {
    const previousDay = addDays(this.selectedDate(), -1);
    this.handleSelectDate(previousDay);
  }

  isTodaySelected(): boolean {
    return isToday(this.selectedDate());
  }
}
