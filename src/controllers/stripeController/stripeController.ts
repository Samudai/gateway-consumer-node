import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { FetchSuccess } from '../../lib/helper/Responsehandler';
const stripe = require('stripe')(
    'sk_test_51OablxGX4twrWFbH5RJh7rmZiJajpaAd1mU67S60kQaGquz7VdLmCtXSGqCgAY6yegccwm5dWnm3e4Vg07kHsZvh00pCeVRhRW'
);

const endpointSecret = 'whsec_333f363d6b501dd39b09a0e895213eb533c104718033f9dad8ec080e50f5e2a1';

export class stripeController {
    webhook = async (req: Request, res: Response, next: NextFunction) => {
        // const sig = req.headers['stripe-signature'];

        // let event;

        // try {
        //     event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
        // } catch (err) {
        //     res.status(400).send(`Webhook Error: ${err}`);
        //     return;
        // }

        // if (event.type === 'checkout.session.completed') {
        //     try {
        //         const checkoutCompleted = event.data.object;
        //         const client_ref_id = checkoutCompleted.client_reference_id;

        //         console.log(checkoutCompleted);

        //         const x = client_ref_id.split('_');
        //         const dao_id = x[0];
        //         const member_id = x[1];

        //         const customer = checkoutCompleted.customer_details;

        //         console.log(customer);

        //         const res1 = await axios.post(`${process.env.SERVICE_DAO}/stripe/customer/add`, {
        //             customer: {
        //                 customer_id: checkoutCompleted.customer,
        //                 name: customer.name,
        //                 email: customer.email,
        //                 address: customer.address,
        //                 phone: customer.phone,
        //             },
        //         });

        //         const subscription = await stripe.subscriptions.retrieve(checkoutCompleted.subscription);

        //         const current_period_end = new Date(subscription.current_period_end * 1000).toISOString();
        //         const current_period_start = new Date(subscription.current_period_start * 1000).toISOString();

        //         const created_at = new Date(subscription.created * 1000).toISOString();

        //         const result = await axios.post(`${process.env.SERVICE_DAO}/stripe/subscription/add`, {
        //             subscription: {
        //                 dao_id,
        //                 member_id,
        //                 subscription_id: checkoutCompleted.subscription,
        //                 customer_id: checkoutCompleted.customer,
        //                 invoice_ids: [checkoutCompleted.invoice],
        //                 subscription_status: subscription.status,
        //                 quantity: subscription.quantity,
        //                 // current_period_end,
        //                 // current_period_start,
        //                 plan: {
        //                     plan_id: subscription.plan.id,
        //                     active: subscription.plan.active,
        //                     currency: subscription.plan.currency,
        //                     interval: subscription.plan.interval,
        //                     interval_count: subscription.plan.interval_count,
        //                 },
        //                 // created_at,
        //             },
        //         });
        //     } catch (err) {
        //         console.log(err);
        //     }
        // }
        // if (event.type === 'customer.subscription.updated') {
        //     const updatedSubscription = event.data.object;

        //     const current_period_end = new Date(updatedSubscription.current_period_end * 1000);
        //     const current_period_start = new Date(updatedSubscription.current_period_start * 1000);

        //     const result = await axios.post(`${process.env.SERVICE_DAO}/stripe/subscription/update`, {
        //         subscription: {
        //             subscription_id: updatedSubscription.id,
        //             invoice_ids: [updatedSubscription.latest_invoice],
        //             subscription_status: updatedSubscription.status,
        //             quantity: updatedSubscription.quantity,
        //             // current_period_end,
        //             // current_period_start,
        //             plan: {
        //                 plan_id: updatedSubscription.plan.id,
        //                 active: updatedSubscription.plan.active,
        //                 currency: updatedSubscription.plan.currency,
        //                 interval: updatedSubscription.plan.interval,
        //                 interval_count: updatedSubscription.plan.interval_count,
        //             },
        //         },
        //     });
        // }
        // if (event.type === 'customer.updated') {
        //     const updatedCustomer = event.data.object;
        //     console.log(updatedCustomer);

        //     const res1 = await axios.post(`${process.env.SERVICE_DAO}/stripe/customer/update`, {
        //         customer: {
        //             customer_id: updatedCustomer.customer,
        //             name: updatedCustomer.name,
        //             email: updatedCustomer.email,
        //             address: updatedCustomer.address,
        //             phone: updatedCustomer.phone,
        //         },
        //     });
        // }
    };

    getPaymentLinkForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const result = await axios.get(`${process.env.SERVICE_DAO}/stripe/getcustomerid/${daoId}`);

            let session;
            if (result && result.data) {
                console.log(result.data.customerId);
                const configuration = await stripe.billingPortal.configurations.create({
                    business_profile: {
                        headline: 'Cactus Practice partners with Stripe for simplified billing.',
                    },
                    features: {
                        customer_update: {
                            allowed_updates: ['email', 'name', 'address', 'phone'],
                            enabled: true,
                        },
                        invoice_history: {
                            enabled: true,
                        },
                        payment_method_update: {
                            enabled: true,
                        },
                        subscription_pause: {
                            enabled: true,
                        },
                        subscription_cancel: {
                            cancellation_reason: {
                                enabled: true,
                                options: ['too_expensive', 'missing_features', 'switched_service', 'unused', 'other'],
                            },
                            enabled: true,
                            mode: 'at_period_end',
                        },
                        subscription_update: {
                            default_allowed_updates: ['quantity', 'price'],
                            enabled: true,
                            products: [
                                {
                                    prices: ['price_1OcdnQGX4twrWFbH79dZfoRe', 'price_1OccZOGX4twrWFbHpS56r7XI'],
                                    product: 'prod_PRVaImBDI4LoW8',
                                },
                            ],
                        },
                    },
                });

                session = await stripe.billingPortal.sessions.create({
                    customer: result.data.customerId,
                    return_url: 'https://dev.samudai.xyz',
                    configuration: configuration.id,
                });
            }

            new FetchSuccess(res, 'BILLING SESSION', session);
        } catch (err: any) {
            console.log(err);

            next(new ErrorException(err, 'Error while Creating Billing Session'));
        }
    };

    getFirstTimeCheckout = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoID = req.body.daoId;
            const memberID = req.body.memberId;
            const billing = req.body.billing;
            const customer_email = req.body.customerEmail;
            const price_tier = req.body.priceTier;

            const monthly = 'price_1OcdnQGX4twrWFbH79dZfoRe';
            const yearly = 'price_1OccZOGX4twrWFbHpS56r7XI';

            let quantity = 0;
            if (price_tier === 'small') {
                quantity = 1;
            } else if (price_tier === 'medium') {
                quantity = 21;
            } else {
                quantity = 51;
            }

            const session = await stripe.checkout.sessions.create({
                client_reference_id: `${daoID}_${memberID}`,
                success_url: 'https://dev.samudai.xyz',
                cancel_url: 'https://dev.samudai.xyz',
                customer_email,
                line_items: [
                    {
                        quantity,
                        adjustable_quantity: {
                            enabled: true,
                        },
                        price: billing === 'monthly' ? monthly : yearly,
                    },
                ],
                mode: 'subscription',
            });

            new FetchSuccess(res, 'FIRST TIME CHECKOUT', session);
        } catch (err: any) {
            console.log(err);
            next(new ErrorException(err, 'Error while Creating First Time Checkout'));
        }
    };

    getUsedLimitsForDao = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;

            const userCount = await axios.get(`${process.env.SERVICE_DAO}/member/licensed/getcount/${daoId}`);

            const projectCount = await axios.get(`${process.env.SERVICE_PROJECT}/project/get/projectcount/${daoId}`);

            const formCount = await axios.get(`${process.env.SERVICE_FORMS}/deal/questions/count/${daoId}`);

            const discussionCount = await axios.get(`${process.env.SERVICE_DISCUSSION}/discussion/countbydao/${daoId}`);

            const result = {
                userCount: userCount.data.count,
                projectCount: projectCount.data.count,
                formCount: formCount.data.count,
                discussionCount: discussionCount.data.count,
            };

            new FetchSuccess(res, 'USED LIMITS COUNTS', result);
        } catch (err: any) {
            console.log(err);
            next(new ErrorException(err, 'Error while fetching Uesd Limits Count'));
        }
    };
}
