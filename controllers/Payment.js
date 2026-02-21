const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const asynHandler = require('express-async-handler');
const ApiError=require('../middlewares/Apierrors')
const Appointment=require('../models/Appointmentschema')
const doc=require('../models/Doctorschema')



exports.checkoutSession = asynHandler(async (req, res, next) => {
    const appointment = await Appointment.findById(req.params.appointmentId);

    if (!appointment) {
        return next(new ApiError('Appointment not found', 404));
    }
const doctor = await doc.findById(appointment.doctor); 
if (!doctor || !doctor.price) {
    return next(new ApiError('Doctor or doctor price not found', 404));
}

const price = Number(doctor.price);
if (!price || isNaN(price)) {
    return next(new ApiError('Appointment price is invalid', 400));
}


    const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        success_url: `http://localhost:5000/success`,
        cancel_url: `http://localhost:5000/cancel`,
        customer_email: req.user.email,
        line_items: [
            {
                price_data: {
                    currency: 'egp',
                    product_data: {
                        name: `Clinic Appointment`,
                    },
                    unit_amount: Math.round(price * 100),
                },
                quantity: 1,
            },
        ],
        metadata: {
            appointmentId: appointment._id.toString(),
            userId: req.user._id.toString()
        }
    });

    res.status(200).json({
        status: 'success',
        session
    });
});

exports.webhookCheckout = async (req, res) => {

    const sig = req.headers['stripe-signature'];

    let event;

    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {

        const session = event.data.object;

        await Payment.create({
            appointment: session.metadata.appointmentId,
            amount: session.amount_total / 100,
            status: 'paid'
        });

    }

    res.status(200).json({ received: true });
};