'use server'

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { drizzle } from "drizzle-orm/mysql2";
import { usersTable } from "../../(db)/user";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { eq } from "drizzle-orm";

const db = drizzle(process.env.DATABASE_URL!)

export async function LoginAction(prevState: any, formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    // const hashedPassword = bcrypt.hashSync(password, 10);

    // const user: typeof usersTable.$inferInsert = {
    //     username,
    //     password: hashedPassword,
    //     email: 'luffy@gmail.com'
    // }

    // await db.insert(usersTable).values(user);

    const payload = await db.select().from(usersTable).where(eq(usersTable.username, username)).limit(1).execute();

    if (payload.length === 0) {
        return { success: false, message: 'User not found' };
    }
    const compare = await bcrypt.compare(password, payload[0].password);

    if (!compare) {
        return { success: false, message: 'Invalid username or password' };
    }

    const token = jwt.sign(payload[0], process.env.JWT_SECRET!, {
        algorithm: 'HS256',
    })


    // const createdUser = await db.select().from(usersTable).where(usersTable.username.eq(username)).limit(1).execute();

    const cookieStore = await cookies();
    cookieStore.set('token', token)
    cookieStore.set('user', JSON.stringify(payload[0]));
    redirect('/landing');
    // Simulate a successful login
    return { success: true, message: 'Login successful', };
}