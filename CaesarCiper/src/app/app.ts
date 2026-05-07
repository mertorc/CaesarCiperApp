import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  inputTEXT: string = '';
  shiftamount: number | null = null;
  outputTEXT: string = '';
  encryptedTEXT: string = '';
  decryptedTEXT: string = '';

  sifrele(): void {
    // Eğer metin girilmediyse veya shift değeri (sayı) boşsa işlem yapmadan çık
    if (!this.inputTEXT || this.shiftamount === null) {
      this.outputTEXT = '';
      return;
    }

    
    let shift = ((this.shiftamount % 26) ); 
    let result = '';

    for (let i = 0; i < this.inputTEXT.length; i++) {
      let char = this.inputTEXT[i];

      
      if (char.match(/[a-z]/i)) {
        let code = this.inputTEXT.charCodeAt(i);

        // Büyük harf kontrolü (A-Z)
        if (code >= 65 && code <= 90) {
          char = String.fromCharCode(((code - 65 + shift) % 26) + 65);
        }
        // Küçük harf kontrolü (a-z)
        else if (code >= 97 && code <= 122) {
          char = String.fromCharCode(((code - 97 + shift) % 26) + 97);
        }
      }
      
      // Şifrelenmiş (veya şifrelenmemiş) karakteri sonuca ekle
      result += char;
    }

    // Elde edilen şifreli metni HTML'deki [value]="outputTEXT" kısmına gönder
    this.outputTEXT = result;
  }

  desifrele(): void {
    // Eğer şifreli metin girilmediyse veya shift değeri (sayı) boşsa işlem yapmadan çık
    if (!this.encryptedTEXT || this.shiftamount === null) {
      this.decryptedTEXT = '';
      return;
    }

    let shift = ((this.shiftamount % 26));
    let result = '';

    for (let i = 0; i < this.encryptedTEXT.length; i++) {
      let char = this.encryptedTEXT[i];

      if (char.match(/[a-z]/i)) {
        let code = this.encryptedTEXT.charCodeAt(i);

        // Büyük harf kontrolü (A-Z)
        if (code >= 65 && code <= 90) {
          char = String.fromCharCode(((code - 65 - shift + 26) % 26) + 65);
        }
        // Küçük harf kontrolü (a-z)
        else if (code >= 97 && code <= 122) {
          char = String.fromCharCode(((code - 97 - shift + 26) % 26) + 97);
        }
      }

      // Çözülmüş karakteri sonuca ekle
      result += char;
    }

    this.decryptedTEXT = result;
  } 
}