class Logger {
  constructor() {
    if (Logger.instance) {
      return Logger.instance;
    }
    this.logs = [];
    Logger.instance = this;
  }

  log(message) {
    this.logs.push(message);
    console.log("[LOG]: " + message);
  }
}

class EmailNotification {
  send(message) {
    console.log("Sending EMAIL: " + message);
  }
}

class SMSNotification {
  send(message) {
    console.log("Sending SMS: " + message);
  }
}

class NotificationFactory {
  static createNotification(channel) {
    if (channel === "email") return new EmailNotification();
    if (channel === "sms") return new SMSNotification();
    throw new Error("Unknown notification channel");
  }
}

// 3. OBSERVER PATTERN
class EventManager {
  constructor() {
    this.subscribers = [];
  }

  subscribe(observer) {
    this.subscribers.push(observer);
  }

  notify(eventData) {
    new Logger().log("Broadcasting event: " + eventData);
    this.subscribers.forEach((sub) => sub.update(eventData));
  }
}

class UserSubscriber {
  constructor(name, preferredChannel) {
    this.name = name;
    this.notifier = NotificationFactory.createNotification(preferredChannel);
  }

  update(eventData) {
    this.notifier.send("Hi " + this.name + ", " + eventData);
  }
}

const logger1 = new Logger();
const logger2 = new Logger();
console.log("Same Logger instance?", logger1 === logger2);

const eventSystem = new EventManager();
eventSystem.subscribe(new UserSubscriber("Rahul", "email"));
eventSystem.subscribe(new UserSubscriber("Priya", "sms"));

eventSystem.notify("Your TEN Internship Task 2 is ready!");