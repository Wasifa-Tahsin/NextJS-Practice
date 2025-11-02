import { NextResponse } from 'next/server'


// This function can be marked `async` if using `await` inside
export function middleware(request) {

    const dummyUserdata={
        role:"admin",
        email:"test@Gmail.com"
    }
    let isServicesPage=request.nextUrl.pathname.includes("/services")
let isAdmin=dummyUserdata.role==="admin"
if(isServicesPage && !isAdmin)
    return NextResponse.redirect(new URL('/', request.url))
  return NextResponse.next()
}
 
