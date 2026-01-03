import { http, HttpResponse } from 'msw'

export const handlers = [
    http.get('https://api.example.com/user', () => {
        return HttpResponse.json({
            id: '15d42a4d-1948-4de4-ba78-b8a893feaf45',
            firstName: 'John',
            lastName: 'Doe'
        })
    })
    // Add other handlers here
]
