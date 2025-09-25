import { Component } from '@angular/core';
import { ContactRow } from '../contact-row/contact-row';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [ContactRow],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.css'
})




export class ContactList {
  contacts: Contact[] = [
    { id: 1, name: 'John Doe', email: 'john@gmail.com'},
    { id: 2, name: 'marto', email: 'mart@gmail.com'}
    ];
}

export interface Contact{
  id: number;
  name: string;
  email: string;

}
