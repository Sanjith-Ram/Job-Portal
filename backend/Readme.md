{
  "fullname":"Sanjith Ram",
  "email": "sanjith@test.com",
  "password":"123456",
  "phoneNumber":"9876543210",
  "role":"recruiter"
}

{
    "fullname":"Harsha",
    "email":"harsha123@gmail.com",
    "phoneNumber":"9998887776",
    "password":"123456",
    "role":"candidate"
}

{
    "jobs": [
        {
            "_id": "69a15509c71310ef50c89612",
            "title": "Frontend Developer",
            "description": "We are looking for a skilled frontend developer to build responsive web applications using React.",
            "requirements": [
                "React",
                " JavaScript",
                " HTML",
                " CSS",
                " Tailwind",
                " Git"
            ],
            "salary": 800000,
            "experienceLevel": 2,
            "location": "Hyderabad",
            "jobType": "Full-time",
            "position": 3,
            "company": {
                "_id": "69a037228bda0544c1ba1ae2",
                "name": "KushiBaby",
                "userId": "69a01d9e3675be977612d03a",
                "createdAt": "2026-02-26T12:05:54.528Z",
                "updatedAt": "2026-02-26T12:10:47.756Z",
                "__v": 0,
                "description": "Khushi Baby is a 10-year old digital health non-profit with expertise in building solutions for health departments. Our solutions have been used by 75K community health workers to reach 48M people, supported by $20M in Ministry of Health funding. Our 90 member team has spent 250K hours co-developing solutions with health workers at the last mile.",
                "location": "jaipur,banglore,mumbai",
                "website": "https://www.khushibaby.org/"
            },
            "created_by": "69a01d9e3675be977612d03a",
            "applications": [],
            "createdAt": "2026-02-27T08:25:45.189Z",
            "updatedAt": "2026-02-27T08:25:45.189Z",
            "__v": 0
        }
    ],
    "success": true
}


PS C:\Users\Sanji> netstat -ano | findstr :3000
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       17656
  TCP    [::]:3000              [::]:0                 LISTENING       17656
  TCP    [::1]:3000             [::]:0                 LISTENING       7568
  TCP    [::1]:3000             [::1]:56597            TIME_WAIT       0
  TCP    [::1]:3000             [::1]:56605            TIME_WAIT       0
  TCP    [::1]:56596            [::1]:3000             TIME_WAIT       0
  TCP    [::1]:56604            [::1]:3000             TIME_WAIT       0
PS C:\Users\Sanji> taskkill /PID 17656 /F
SUCCESS: The process with PID 17656 has been terminated.
PS C:\Users\Sanji> taskkill /PID 7568 /F
SUCCESS: The process with PID 7568 has been terminated.
PS C:\Users\Sanji> netstat -ano | findstr :3000
PS C:\Users\Sanji> netstat -ano | findstr :3000
PS C:\Users\Sanji>