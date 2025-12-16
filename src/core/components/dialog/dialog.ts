import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
@Component({
  selector: 'app-dialog',
  imports: [
    Dialog, 
    ButtonModule, 
    InputTextModule
  ],
  templateUrl: './dialog.html',
  styleUrl: './dialog.css',
})
export class DialogComponent implements OnInit{
  @Input() visible: boolean = false;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() cancel = new EventEmitter<void>();
  @Output() submit = new EventEmitter<any>();

  showDialog() {
    this.visible = true;
  }

  ngOnInit(): void {
    console.log('App Dialog')
  }
  

  onClose() {
    this.visible = false;
    this.visibleChange.emit(false);
    this.cancel.emit();
    // this.form.reset();
  }

}
