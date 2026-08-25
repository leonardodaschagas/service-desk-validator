ts
export class TicketValidator {
  public static isValidTitle(title: string | null | undefined): boolean {
    if (!title) {
      return false;
    }

    const trimmedTitle = title.trim();

    return trimmedTitle.length >= 5 && trimmedTitle.length <= 100;
  }
}