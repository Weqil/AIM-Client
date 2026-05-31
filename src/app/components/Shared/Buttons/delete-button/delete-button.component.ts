import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-delete-button',
  templateUrl: './delete-button.component.html',
  styleUrls: ['./delete-button.component.scss'],
})
export class DeleteButtonComponent  implements OnInit {

  @Output() delete = new EventEmitter<void>();

  constructor() { }

  ngOnInit() {}

  onDelete() {
    this.delete.emit();
  }

}
