// Stub Supabase server client to prevent import errors
export async function createClient() {
  return {
    auth: {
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
        not: () => ({
          single: async () => ({ data: null, error: new Error("Database not available") }),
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
  }
}
