
import express from "express";
import passport from "passport";

const authRouter = express.Router();

authRouter.get("/login", (req, res) => {
  res.render("login");
});

authRouter.get(
  "/google/login",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

authRouter.get(
  "/google/redirect",
  passport.authenticate("google", {
    failureRedirect: "/auth/login",
  }),
  (req, res) => {
    res.redirect("/profile");
  }
);

authRouter.get("/logout", (req, res, next) => {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }

      res.clearCookie("connect.sid");
      res.redirect("/");
    });
  });
});

export default authRouter;
