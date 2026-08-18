import prisma from "../lib/prisma.js";


const authSeller = async (userId) => {
    try {
        const store = await prisma.store.findFirst({
            where: {
                userId: userId
            },
            include: { store: true }
        });
        return store;
    } catch (error) {

    }
}
   