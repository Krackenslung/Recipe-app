// import dependencies
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { findByEmail, createUser } = require('../models/user.model');

// passport
passport.use(new GoogleStrategy(
    {
        clientID: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        callbackURL: process.env.CALLBACK_URL
    },
    async (accessToken, refreshToken, profile, done) => {
        try {
            const email = profile.emails[0].value;

            let user = await findByEmail(email);

            if (!user) {
                await createUser({
                    name: profile.displayName,
                    email
                });

                user = await findByEmail(email);
            }

            // map DB columns (PascalCase) so the token payload has id/email/role
            return done(null, {
                id: user.Id ?? user.id,
                name: user.Name ?? user.name,
                email: user.Email ?? user.email,
                role: user.Role ?? user.role
            });
        } catch (error) {
            return done(error, null);
        }
    }
));

//serialize user
passport.serializeUser((user, done) => {
    done(null, user);
});

//deserialize user
passport.deserializeUser((user, done) => {
    done(null, user);
});
