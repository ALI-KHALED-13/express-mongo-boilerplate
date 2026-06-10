import { rateLimit } from 'express-rate-limit';

const headers = { // common headers configs as recommended by package
	standardHeaders: true, 
	legacyHeaders: false,
}
// N.B: you might need to use https://www.npmjs.com/package/rate-limit-memcached for external memory story, if runing multiple instances

export const GeneralLimiter = rateLimit({
	windowMs: 10 * 60 * 1000, // 10 minutes
	limit: (req)=> {
		return req.get('host')?.includes("fablebox.net")? 200 : 300; // Limit each IP to 200 requests per `window` (here, per 10 minutes). unless in dev mode
	}, 
	message: { message: 'Too Many Requests' },
	...headers,

});

export const createCharacterRateLimiter = rateLimit({
	windowMs: 2 * 60 * 1000, // watch for 2 minutes
	limit: 6,
	message: { message: 'Too Many characters in a short time, try after a bit' },
	...headers
})

