import { injectable } from "inversify";
import { BaseRepository } from "@/database/base.repository";
import { IUser, UserModel } from "@/database/models/user.model";

@injectable()
export class UserRepository extends BaseRepository<IUser> {
  constructor() {
    super(UserModel);
  }

  
  async findByEmail(email: string): Promise<IUser | null> {
    return this.findOne({ email });
  }

}