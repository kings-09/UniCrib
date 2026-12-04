import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

let mockUser = null;
let mockRole = 1;

jest.mock('../supabaseClient', () => ({
  supabase: {
    auth: {
      getUser: () => Promise.resolve({ data: { user: mockUser } }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
    },
    from: () => ({
      select: () => ({
        eq: () => ({ single: () => Promise.resolve({ data: { role_id: mockRole } }) }),
      }),
    }),
  },
}));

function renderAt(allowedRoles) {
  return render(
    <MemoryRouter initialEntries={['/secret']}>
      <Routes>
        <Route path="/login" element={<p>login page</p>} />
        <Route path="/dashboard" element={<p>dashboard page</p>} />
        <Route
          path="/secret"
          element={
            <ProtectedRoute allowedRoles={allowedRoles}>
              <p>secret content</p>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );
}

test('redirects logged-out users to /login', async () => {
  mockUser = null;
  renderAt();
  expect(await screen.findByText('login page')).toBeInTheDocument();
});

test('lets a logged-in user through when no role is required', async () => {
  mockUser = { id: 'u1' };
  renderAt();
  expect(await screen.findByText('secret content')).toBeInTheDocument();
});

test('redirects users whose role is not allowed', async () => {
  mockUser = { id: 'u1' };
  mockRole = 1;
  renderAt([2]);
  expect(await screen.findByText('dashboard page')).toBeInTheDocument();
});

test('lets users with an allowed role through', async () => {
  mockUser = { id: 'u1' };
  mockRole = 2;
  renderAt([2]);
  expect(await screen.findByText('secret content')).toBeInTheDocument();
});
