export default class InputHandler {
  constructor() {
    this.keys = [];
    this.lastKey = null;

    window.addEventListener("keydown", e => {
      if (e.key === "Backspace") {
        this.keys.push("Backspace");
        return;
      }
      
      if (e.key.length === 1) {
        if (!this.keys.includes(e.key)) {
          this.keys.push(e.key);
        }
        return;
      }

      if (!this.keys.includes(e.key)) {
        this.keys.push(e.key);
      }
    });

    window.addEventListener("keyup", e => {
      if (e.key !== "Backspace" && e.key.length === 1) {
        this.keys = this.keys.filter(key => key !== e.key);
      } else {
        this.keys = this.keys.filter(key => key !== e.key);
      }
    });
  }
}
