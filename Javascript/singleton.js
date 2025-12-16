class Singleton {
    constructor() {
        this.socketList = {};
    }

    add(userId, socket) {
        if (!this.socketList[userId]) this.socketList[userId] = socket;
    }

    remove(userId) {
        if (this.socketList[userId]) delete this.socketList[userId];
    }

    getSocketList() {
        return this.socketList;
    }

    getSocketById(userId) {
        return this.socketList[userId];
    }
}

const sg = new Singleton();
export { sg };
