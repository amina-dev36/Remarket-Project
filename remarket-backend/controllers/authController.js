import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import validator from "validator";
import transporter from "../configs/nodemailer.js";
import googleClient from "../configs/google.js";

export const registerUser = async (req, res) => {
  try {
    const { email, name, phone_number, password, confirm_password } = req.body;

    const existingUser = await User.findOne({ email });

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    if (!validator.isMobilePhone(phone_number, "any")) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number format",
      });
    }

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Validation failed: Email is already registered.",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    if (password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // OTP CODE LOGIC
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    const newUser = new User({
      userName: name,
      email: email,
      password: hashedPassword,
      phoneNo: phone_number,
      accountType: "Seller",
      authProvider: "local",
      otp: otpCode,
      otpExpires: Date.now() + 10 * 60 * 1000,
    });

    await newUser.save();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verify you Remarket Account",
      html: `
        <div style="font-family: sans-serif; text-align: center; padding: 20px;">
          <h2>Welcome to Remarket!</h2>
          <p>Please use the following One-Time Password (OTP) to verify your account:</p>
          <h1 style="color: #4A90E2; letter-spacing: 5px;">${otpCode}</h1>
          <p>This code is valid for <b>10 minutes</b>.</p>
        </div>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`Email sent successfully to ${email}`);
    } catch (error) {
      console.error("Mail Sending Error:", mailError);
    }

    console.log(`OTP for ${email} is: ${otpCode}`);
    res.status(200).json({
      success: true,
      message: "Registration successful. OTP code has been sent to your email.",
      data: {
        email: email,
        expires_in_seconds: 600,
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Register Error", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      data: null,
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  }
};

export const registerMobileUser = async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Validation failed: Email is already registered.",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    // OTP CODE LOGIC
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    const newUser = new User({
      userName: name,
      email: email,
      accountType: "Buyer",
      authProvider: "local",
      otp: otpCode,
      otpExpires: Date.now() + 10 * 60 * 1000,
    });

    await newUser.save({ validateBeforeSave: false });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verify you Remarket Account",
      html: `
        <div style="font-family: sans-serif; text-align: center; padding: 20px;">
          <h2>Welcome to Remarket!</h2>
          <p>Please use the following One-Time Password (OTP) to verify your account:</p>
          <h1 style="color: #4A90E2; letter-spacing: 5px;">${otpCode}</h1>
          <p>This code is valid for <b>10 minutes</b>.</p>
        </div>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`Email sent successfully to ${email}`);
    } catch (error) {
      console.error("Mail Sending Error:", mailError);
    }

    console.log(`OTP for ${email} is: ${otpCode}`);
    res.status(200).json({
      success: true,
      message: "Registration successful. OTP code has been sent to your email.",
      data: {
        email: email,
        expires_in_seconds: 600,
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const registerCompleteMobile = async (req, res) => {
  try {
    const { email, password, confirm_password } = req.body;

    if (!password || password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please start registration again.",
      });
    }

    if (!user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Please verify your email via OTP first.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    // The user will get token as soon as registercomplete
    // JWT TOKEN
    const accessToken = jwt.sign(
      { id: user._id, role: user.accountType },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(201).json({
      success: true,
      message: "Registration complete! Your password has been set.",
      data: {
        accessToken,
        tokenType: "Bearer",
        user: {
          id: user._id,
          userName: user.userName,
          email: user.email,
          accountType: user.accountType,
        },
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Register Complete Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error during registration completion",
    });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
        phoneNo: user.phoneNo,
        accountType: user.accountType,
        seller_image: user.profileImage,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email }).select("+otp");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    if (String(user.otp) !== String(otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP code.",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    if (user.otpExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please resend.",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: "Email verified successfully. Your account is created",
      data: null,
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      data: null,
      meta: { endpoint: req.originalUrl, timestamp: new Date().toISOString() },
    });
  }
};

export const resentOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "This account is already verified. Please login",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    const newOtpCode = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = newOtpCode;
    user.otpExpires = Date.now() + 10 * 60 * 1000;

    await user.save();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your New Verification Code - Remarket",
      html: `
        <div style="font-family: sans-serif; text-align: center; padding: 20px;">
          <h2>New Verification Code</h2>
          <p>You requested a new code. Use the OTP below:</p>
          <h1 style="color: #4A90E2; letter-spacing: 5px;">${newOtpCode}</h1>
          <p>This code expires in 10 minutes.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({
      success: true,
      message: "A new OTP code has been sent to your email",
      data: {
        email: email,
        expires_in_seconds: 600,
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Resend OTP Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      data: null,
      meta: { endpoint: req.originalUrl, timestamp: new Date().toISOString() },
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (user.authProvider === "google") {
      return sendError(
        "This account was created using Google. Please continue with Google Sign-In.",
      );
    }

    const sendError = (details) => {
      return res.status(401).json({
        success: false,
        message: "Login failed",
        data: null,
        error: {
          code: "UNAUTHORIZED",
          details: details,
        },
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    };

    if (!user) {
      return sendError(
        "Invalid email or password. Please check your credentials.",
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendError(
        "Invalid email or password. Please check your credentials",
      );
    }

    if (!user.isVerified) {
      return sendError("Please verify your account first.");
    }

    // JWT TOKEN
    const accessToken = jwt.sign(
      { id: user._id, role: user.accountType },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        accessToken: accessToken,
        tokenType: "Bearer",
        expiresIn: 3600,
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (user.authProvider === "google") {
      return res.status(400).json({
        success: false,
        message:
          "This account uses Google Login. Please sign in with Google instead.",
      });
    }

    if (!user) {
      return res.status(200).json({
        success: true,
        message:
          "If an account exists with this email, on OTP code has been sent.",
        data: null,
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    const resetOtp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = resetOtp;
    user.otpExpires = Date.now() + 10 * 60 * 1000;
    await user.save();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset OTP - Remarket",
      html: `<h3>Reset Your Password</h3>
             <p>Your OTP for password reset is: <b>${resetOtp}</b></p>
             <p>This code expires in 10 minutes.</p>`,
    };

    try {
      await transporter.sendMail(mailOptions);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "We were unable to process your request.",
        data: null,
        error: {
          code: "SERVER_ERROR",
          details:
            "The mail server is currently unreachable. Please try again later.",
        },
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    res.status(200).json({
      success: true,
      message:
        "If an account exists with this email, an OTP code has been sent.",
      data: null,
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      data: null,
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  }
};

export const verifyForgetPassword = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "OTP verification failed.",
        data: null,
        error: {
          code: "INVALID_OTP",
          details:
            "The OTP provided is incorrect. Please check the code and try again.",
        },
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP verification failed.",
        data: null,
        error: {
          code: "INVALID_OTP",
          details:
            "The OTP provided is incorrect. Please check the code and try again.",
        },
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    res.status(200).json({
      success: true,
      message: "OTP verified. You may now reset your password.",
      data: {
        email: user.email,
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      data: null,
      meta: { endpoint: req.originalUrl, timestamp: new Date().toISOString() },
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, new_password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "We were unable to process your request.",
        data: null,
        error: { code: "USER_NOT_FOUND", details: "User not found." },
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(new_password, salt);

    user.password = hashedPassword;

    user.otp = undefined;
    user.otpExpires = undefined;

    await user.save();

    res.status(200).json({
      success: true,
      message:
        "Password has been reset successfully. Please login with your new password",
      data: null,
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "We were unable to process your request.",
      data: null,
      error: {
        code: "SERVER_ERROR",
        details: "An internal error occurred.",
      },
      meta: { endpoint: req.originalUrl, timestamp: new Date().toISOString() },
    });
  }
};

export const logoutUser = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Successfully logged out.",
    });
  } catch (error) {}
};

export const googleAuth = async (req, res) => {
  try {
    const { idToken, accountType } = req.body;

    const allowedAccountTypes = ["Buyer", "Seller"];
    const finalAccountType = allowedAccountTypes.includes(accountType)
      ? accountType
      : "Buyer";

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Google ID token is required",
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const { sub: googleId, email, name, picture, email_verified } = payload;

    if (!email_verified) {
      return res.status(401).json({
        success: false,
        message: "Google account email not verified",
      });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        userName: name,
        email,
        googleId,
        profileImage: [picture],
        authProvider: "google",
        isVerified: true,
        accountType: finalAccountType,
      });
    }

    // JWT
    const accessToken = jwt.sign(
      { id: user._id, role: user.accountType },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(200).json({
      success: true,
      message: "Google authentication successful",
      data: {
        accessToken,
        tokenType: "Bearer",
        expiresIn: 3600,
        user: {
          id: user._id,
          userName: user.userName,
          email: user.email,
          accountType: user.accountType,
          profileImage: user.profileImage,
        },
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Google Auth Error:", error);
    res.status(500).json({
      success: false,
      message: "Google authentication failed",
    });
  }
};
