import { loginUser, registerUser } from "../services/authService.js";

export async function register(request, response) {
  response.status(201).json(await registerUser(request.body));
}

export async function login(request, response) {
  response.json(await loginUser(request.body));
}

export function currentUser(request, response) {
  response.json({ user: request.user.toSafeObject() });
}
