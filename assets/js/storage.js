/**
 * Configuración de almacenamiento local (localStorage)
 * Simula una base de datos sin necesidad de servidor
 */

const StorageManager = {
    // Claves para localStorage
    KEYS: {
        USERS: 'walletUsers',
        CURRENT_USER: 'currentUser',
        TRANSACTIONS: 'walletTransactions',
        CONTACTS: 'walletContacts',
        ACCOUNTS: 'walletAccounts'
    },

    /**
     * Inicializa los datos por defecto en localStorage
     */
    init() {
        // Crear usuarios de prueba si no existen
        if (!this.getUsers()) {
            const defaultUsers = [
                {
                    id: 1,
                    email: 'juan@example.com',
                    password: '123456',
                    name: 'Juan Pérez',
                    balance: 5000.00,
                    createdAt: new Date()
                },
                {
                    id: 2,
                    email: 'maria@example.com',
                    password: '123456',
                    name: 'María García',
                    balance: 3500.00,
                    createdAt: new Date()
                }
            ];
            localStorage.setItem(this.KEYS.USERS, JSON.stringify(defaultUsers));
        }

        // Crear contactos de prueba si no existen
        if (!this.getContacts()) {
            const defaultContacts = [
                { id: 1, userId: 1, name: 'María García',  email: 'maria@example.com',  bank: 'Bancolombia', createdAt: new Date() },
                { id: 2, userId: 1, name: 'Carlos López',  email: 'carlos@example.com', bank: 'Nequi',       createdAt: new Date() }
            ];
            localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(defaultContacts));
        }

        // Crear cuentas bancarias de prueba si no existen
        if (!this.getAccounts()) {
            const defaultAccounts = [
                { id: 1, userId: 1, bankName: 'Bancolombia', accountNumber: '123-456789-00', accountType: 'Ahorros',   holderName: 'Juan Pérez', createdAt: new Date() },
                { id: 2, userId: 1, bankName: 'Nequi',       accountNumber: '3001234567',    accountType: 'Ahorros',   holderName: 'Juan Pérez', createdAt: new Date() }
            ];
            localStorage.setItem(this.KEYS.ACCOUNTS, JSON.stringify(defaultAccounts));
        }

        // Crear transacciones de prueba si no existen
        if (!this.getTransactions()) {
            const defaultTransactions = [
                {
                    id: 1,
                    userId: 1,
                    type: 'deposit',
                    amount: 1000.00,
                    description: 'Depósito inicial',
                    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                    status: 'completed'
                },
                {
                    id: 2,
                    userId: 1,
                    type: 'transfer',
                    amount: 500.00,
                    recipientName: 'María García',
                    description: 'Transferencia a María',
                    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                    status: 'completed'
                },
                {
                    id: 3,
                    userId: 1,
                    type: 'withdrawal',
                    amount: 200.00,
                    description: 'Retiro de efectivo',
                    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                    status: 'completed'
                }
            ];
            localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(defaultTransactions));
        }
    },

    /**
     * Obtiene todos los usuarios
     */
    getUsers() {
        const users = localStorage.getItem(this.KEYS.USERS);
        return users ? JSON.parse(users) : null;
    },

    /**
     * Obtiene un usuario por email y contraseña
     */
    getUserByCredentials(email, password) {
        const users = this.getUsers();
        if (!users) return null;
        
        return users.find(u => u.email === email && u.password === password);
    },

    /**
     * Obtiene un usuario por ID
     */
    getUserById(id) {
        const users = this.getUsers();
        if (!users) return null;
        return users.find(u => u.id === id);
    },

    /**
     * Verifica si el email ya existe
     */
    emailExists(email) {
        const users = this.getUsers();
        if (!users) return false;
        return users.some(u => u.email === email);
    },

    /**
     * Registra un nuevo usuario
     */
    registerUser(email, password, name) {
        if (this.emailExists(email)) {
            return { success: false, message: 'El email ya está registrado' };
        }

        const users = this.getUsers();
        const newUser = {
            id: users.length + 1,
            email,
            password,
            name,
            balance: 0,
            createdAt: new Date()
        };

        users.push(newUser);
        localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
        return { success: true, user: newUser };
    },

    /**
     * Establece el usuario actual
     */
    setCurrentUser(user) {
        localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
    },

    /**
     * Obtiene el usuario actual
     */
    getCurrentUser() {
        const user = localStorage.getItem(this.KEYS.CURRENT_USER);
        return user ? JSON.parse(user) : null;
    },

    /**
     * Limpia el usuario actual (logout)
     */
    clearCurrentUser() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
    },

    /**
     * Obtiene todas las transacciones
     */
    getTransactions() {
        const transactions = localStorage.getItem(this.KEYS.TRANSACTIONS);
        return transactions ? JSON.parse(transactions) : null;
    },

    /**
     * Obtiene las transacciones de un usuario
     */
    getUserTransactions(userId) {
        const transactions = this.getTransactions();
        if (!transactions) return [];
        return transactions.filter(t => t.userId === userId).sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    /**
     * Agrega una nueva transacción
     */
    addTransaction(transaction) {
        const transactions = this.getTransactions() || [];
        const newTransaction = {
            id: transactions.length + 1,
            ...transaction,
            date: new Date(),
            status: 'completed'
        };
        transactions.push(newTransaction);
        localStorage.setItem(this.KEYS.TRANSACTIONS, JSON.stringify(transactions));
        return newTransaction;
    },

    /**
     * Actualiza el saldo del usuario
     */
    updateUserBalance(userId, newBalance) {
        const users = this.getUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        
        if (userIndex !== -1) {
            users[userIndex].balance = newBalance;
            localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
            
            // Actualizar usuario actual si es el mismo
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === userId) {
                this.setCurrentUser(users[userIndex]);
            }
            
            return true;
        }
        return false;
    },

    /**
     * Obtiene todos los contactos
     */
    getContacts() {
        const contacts = localStorage.getItem(this.KEYS.CONTACTS);
        return contacts ? JSON.parse(contacts) : null;
    },

    /**
     * Obtiene los contactos de un usuario
     */
    getUserContacts(userId) {
        const contacts = this.getContacts();
        if (!contacts) return [];
        return contacts.filter(c => c.userId === userId);
    },

    /**
     * Agrega un nuevo contacto
     */
    addContact(userId, name, email, bank) {
        const contacts = this.getContacts() || [];
        const newContact = {
            id: Date.now(),
            userId,
            name,
            email,
            bank: bank || '',
            createdAt: new Date()
        };
        contacts.push(newContact);
        localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(contacts));
        return newContact;
    },

    updateContact(contactId, data) {
        const contacts = this.getContacts() || [];
        const idx = contacts.findIndex(c => c.id === contactId);
        if (idx === -1) return false;
        contacts[idx] = { ...contacts[idx], ...data };
        localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(contacts));
        return contacts[idx];
    },

    deleteContact(contactId) {
        const contacts = this.getContacts();
        const filteredContacts = contacts.filter(c => c.id !== contactId);
        localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(filteredContacts));
        return true;
    },

    // ── Cuentas bancarias ───────────────────────────────────────────

    getAccounts() {
        const data = localStorage.getItem(this.KEYS.ACCOUNTS);
        return data ? JSON.parse(data) : null;
    },

    getUserAccounts(userId) {
        const accounts = this.getAccounts();
        if (!accounts) return [];
        return accounts.filter(a => a.userId === userId);
    },

    getAccountById(id) {
        const accounts = this.getAccounts();
        if (!accounts) return null;
        return accounts.find(a => a.id === id) || null;
    },

    addAccount(userId, bankName, accountNumber, accountType, holderName) {
        const accounts = this.getAccounts() || [];
        const newAccount = { id: Date.now(), userId, bankName, accountNumber, accountType, holderName, createdAt: new Date() };
        accounts.push(newAccount);
        localStorage.setItem(this.KEYS.ACCOUNTS, JSON.stringify(accounts));
        return newAccount;
    },

    updateAccount(accountId, data) {
        const accounts = this.getAccounts();
        const idx = accounts.findIndex(a => a.id === accountId);
        if (idx === -1) return false;
        accounts[idx] = { ...accounts[idx], ...data };
        localStorage.setItem(this.KEYS.ACCOUNTS, JSON.stringify(accounts));
        return true;
    },

    deleteAccount(accountId) {
        const accounts = this.getAccounts();
        localStorage.setItem(this.KEYS.ACCOUNTS, JSON.stringify(accounts.filter(a => a.id !== accountId)));
        return true;
    },

    /**
     * Limpia todos los datos (útil para desarrollo)
     */
    clearAll() {
        Object.values(this.KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    }
};

// Inicializar almacenamiento al cargar
document.addEventListener('DOMContentLoaded', () => {
    StorageManager.init();
});
