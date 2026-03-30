import db from "@/libs/db";

export async function isExistedUser(email: string) {
    return db.user.findUnique({
        where: {email: email}
    })
}

export async function createUser(email: string, name: string, passwordHash: string, nickname: string, birthDay: string) {
    const birthday = new Date(birthDay);
    return db.user.create({
        data: {
            email,
            name,
            passwordHash,
            nickname,
            birthDay: birthday
        }
    })
}

export async function findUser(email: string) {
    return db.user.findUnique({
        where: {email},
        select: {
            id: true,
            passwordHash: true,
            role: true
        }
    })
}

export async function findById(id: number) {
    return db.user.findUnique({
        where: {id},
        select: {
            id: true,
            nickname: true,
            userProfile: true,
            role: true
        }
    })
}

export async function updateProfileUrl(id: number, userProfile: string) {
    return db.user.update({
        where: {id},
        data: {userProfile}
    })
}