export function fakeLogin(username, password) {
  if (username === "admin" && password === "123") {
    return { token: "fake-token-123", user: { name: "Admin" } };
  }
  throw new Error("Credenciais inválidas");
}
