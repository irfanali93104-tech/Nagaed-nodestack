import React from 'react';

export default function ReadmeSection() {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-sm text-slate-300">
      <h3 className="font-semibold text-xl text-white mb-6">Production-Ready Backend Documentation</h3>

      <div className="space-y-8">
        <div>
          <div className="font-semibold text-emerald-400 mb-2">SQL Schema (MySQL)</div>
          <pre className="bg-black p-4 rounded-xl text-xs overflow-x-auto">CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);</pre>
        </div>

        <div>
          <div className="font-semibold text-emerald-400 mb-2">API Testing Examples (cURL)</div>
          <pre className="bg-black p-4 rounded-xl text-xs overflow-x-auto">{`curl -X POST http://localhost:3000/api/register -H "Content-Type: application/json" -d '{"name":"Alex","email":"demo@nodestack.dev","password":"SecurePass123!"}'

curl -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email":"demo@nodestack.dev","password":"SecurePass123!"}'

curl -X GET http://localhost:3000/api/users/1 -H "Authorization: Bearer YOUR_JWT_TOKEN"`}</pre>
        </div>

        <div>
          <div className="font-semibold text-emerald-400 mb-2">Key Features Implemented</div>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li>MVC folder structure: routes, controllers, services, models, middleware, config</li>
            <li>bcrypt password hashing before storage</li>
            <li>JWT token generation + middleware protected routes</li>
            <li>express-validator for request validation</li>
            <li>dotenv environment configuration</li>
            <li>mysql2 database connection pool</li>
            <li>Consistent JSON error responses + HTTP status codes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
