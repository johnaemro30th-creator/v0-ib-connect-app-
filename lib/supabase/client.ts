// Stub Supabase client to prevent import errors
export function createClient() {
  return {
    auth: {
      signInWithPassword: async () => ({ data: null, error: new Error("Authentication not available") }),
      signUp: async () => ({ data: null, error: new Error("Authentication not available") }),
      signOut: async () => ({ error: null }),
      getUser: async () => ({ data: null, error: new Error("Authentication not available") }),
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () => ({ data: null, error: new Error("Database not available") }),
        }),
        order: () => ({
          limit: () => ({
            single: async () => ({ data: null, error: new Error("Database not available") }),
          }),
        }),
      }),
      insert: async () => ({ error: new Error("Database not available") }),
      update: () => ({
        eq: async () => ({ error: new Error("Database not available") }),
      }),
      delete: () => ({
        eq: async () => ({ error: new Error("Database not available") }),
      }),
    }),
    channel: () => ({
      on: () => ({
        subscribe: () => {},
      }),
    }),
    removeChannel: () => {},
  }
}
