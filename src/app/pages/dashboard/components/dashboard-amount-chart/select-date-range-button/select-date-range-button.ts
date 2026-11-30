import { Component, computed, input, InputSignal, output, OutputEmitterRef, Signal, signal, ViewChild, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CHART_FILTER, ChartFilterType } from 'app/pages/dashboard/types/chart-resume';
import { addDays, addMonths, addYears, endOfWeek, endOfYear, format, isThisMonth, isThisWeek, isThisYear, isToday, startOfWeek, startOfYear, subDays, subMonths, subYears } from 'date-fns';
import { fr } from 'date-fns/locale';
import { ButtonModule } from 'primeng/button';
import { ButtonGroupModule } from 'primeng/buttongroup';
import { DatePickerModule } from 'primeng/datepicker';
import { Popover, PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-select-date-range-button',
  imports: [
    ButtonGroupModule,
    ButtonModule,
    DatePickerModule,
    PopoverModule,
    FormsModule
  ],
  templateUrl: './select-date-range-button.html',
  styleUrl: './select-date-range-button.css',
})
export class SelectDateRangeButton {
  // vars
  @ViewChild("datepicker") datepicker!: Popover;
  
  disabled: InputSignal<boolean> = input(false);
  
  filter: InputSignal<ChartFilterType> = input.required();
  protected selectedDate: WritableSignal<Date> = signal(new Date());
  protected today: Date = new Date();
  protected dateLabel: Signal<string> = computed(() => {
    const filter: ChartFilterType = this.filter();
    const selectedDate: Date = this.selectedDate();
    switch (filter) {
      case CHART_FILTER.week:
      default:
        if (isThisWeek(selectedDate, { locale: fr })) {
          return "Cette semaine";
        }
        const formatStr: string = isThisYear(selectedDate) ? "dd MMMM" : "dd MMM yyyy";
        return `${format(startOfWeek(selectedDate, { locale: fr }), formatStr, { locale: fr })} - ${format(endOfWeek(selectedDate, { locale: fr }), formatStr, { locale: fr })}`;
      
      case CHART_FILTER.month:
        if (isThisYear(selectedDate)) {
          return "Cette année";
        }
        return format(selectedDate, "yyyy", { locale: fr });

      case CHART_FILTER.year:
        return `${format(subYears(selectedDate, 4), "yyyy", { locale: fr })} - ${isThisYear(selectedDate) ? "Cette année" : format(selectedDate, "yyyy", { locale: fr })}`;
    }
  });
  protected disabledNext: Signal<boolean> = computed(() => {
    const date: Date = this.selectedDate();
    const filter: ChartFilterType = this.filter();
    switch (filter) {
      case CHART_FILTER.week:
        return isThisWeek(date, { locale: fr });

      case CHART_FILTER.month:
      case CHART_FILTER.year:
        return isThisYear(date);
      
      default:
        return false;
    }
  });
  
  selectedDateChange: OutputEmitterRef<Date> = output<Date>();

  setAndEmit(date: Date): void {
    this.selectedDate.set(date);
    this.selectedDateChange.emit(date);
  }
  
  handleSelectDate(date: Date): void {
    this.datepicker.hide();
    this.setAndEmit(date);
  }

  handleNext(): void {
    switch (this.filter()) {
      case CHART_FILTER.week:
        if (isThisWeek(this.selectedDate(), { locale: fr })) return;

        const endWeek: Date = endOfWeek(this.selectedDate(), { locale: fr });
        this.setAndEmit(addDays(endWeek, 1));
        break;
        
      case CHART_FILTER.month:
        if (isThisYear(this.selectedDate())) return;

        this.setAndEmit(addYears(this.selectedDate(), 1));
        break;

      case CHART_FILTER.year:
        if (isThisYear(this.selectedDate())) return;
        
        this.setAndEmit(addYears(this.selectedDate(), 1));
        break;
    }
  }

  handlePrevious(): void {
    switch (this.filter()) {
      case CHART_FILTER.week:
        const startWeek: Date = startOfWeek(this.selectedDate(), { locale: fr });
        this.setAndEmit(subDays(startWeek, 1));
        break;
        
      case CHART_FILTER.month:
        this.setAndEmit(subYears(this.selectedDate(), 1));
        break;

      case CHART_FILTER.year:
        this.setAndEmit(subYears(this.selectedDate(), 1));
        break;
    }
  }

  isTodaySelected(): boolean {
    return isToday(this.selectedDate());
  }
}
