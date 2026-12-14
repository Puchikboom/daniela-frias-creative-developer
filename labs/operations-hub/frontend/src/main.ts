import {Component, inject, signal} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {HttpClient, provideHttpClient} from '@angular/common/http';
import {ReactiveFormsModule, FormControl, FormGroup, Validators} from '@angular/forms';

type Status = 'new' | 'in_progress' | 'completed';
interface Order { id: number; title: string; status: Status; assignee: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.html'
})
class AppComponent {
  private http = inject(HttpClient);
  private readonly api = 'http://localhost:5000/api';
  orders = signal<Order[]>([]);
  loading = signal(false);
  saving = signal(false);
  error = signal('');
  form = new FormGroup({
    title: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(3), Validators.maxLength(120)]}),
    assignee: new FormControl('', {nonNullable: true, validators: [Validators.maxLength(100)]})
  });
  constructor() { this.load(); }
  load(): void {
    this.loading.set(true);
    this.http.get<Order[]>(this.api + '/orders').subscribe({
      next: data => { this.orders.set(data); this.loading.set(false); this.error.set(''); },
      error: () => { this.loading.set(false); this.error.set('Unable to load orders. Start the local .NET API on port 5000.'); }
    });
  }
  create(): void {
    if (this.form.invalid || this.saving()) return;
    this.saving.set(true);
    this.http.post<Order>(this.api + '/orders', this.form.getRawValue()).subscribe({
      next: () => { this.saving.set(false); this.form.reset({title: '', assignee: ''}); this.load(); },
      error: () => { this.saving.set(false); this.error.set('Unable to save order.'); }
    });
  }
  changeStatus(order: Order, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as Status;
    this.http.patch<Order>(this.api + '/orders/' + order.id + '/status', {status}).subscribe({
      next: () => this.load(),
      error: () => { this.error.set('Status change failed.'); this.load(); }
    });
  }
}
bootstrapApplication(AppComponent, {providers: [provideHttpClient()]}).catch(console.error);
