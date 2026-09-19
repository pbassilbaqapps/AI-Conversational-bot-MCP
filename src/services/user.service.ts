export interface User {
  id: string;
  name: string;
  status:
    | "active"
    | "inactive";
  creation_date: Date;
}

class UserService {
  async getUser(userId: string): Promise<User | null> {
    // Replace this mock with your real REST API / DB call.
    return {
      id: userId,
      status: "active",
      name: "Foo Bar",
      creation_date: new Date(),
    };
  }
}

export const userService = new UserService();
