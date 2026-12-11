import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { PaymentSummary } from './PaymentSummary';

vi.mock('axios');

describe('PaymentSummary component', () => {
    let loadCart;
    let user;
    let paymentSummary;

    beforeEach(() => {
        loadCart = vi.fn();
        paymentSummary = {
            "totalItems": 3,
            "productCostCents": 4275,
            "shippingCostCents": 499,
            "totalCostBeforeTaxCents": 4774,
            "taxCents": 477,
            "totalCostCents": 5251
        };
        user = userEvent.setup();
    });

    it('displays the correct details', async () => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
            </MemoryRouter>
        );

        const productCostCents = screen.getByTestId('productCostCents');
        expect(within(productCostCents).getByText('3 Items:')).toBeInTheDocument();
        expect(within(productCostCents).getByText('$42.75')).toBeInTheDocument();
        expect(productCostCents).toHaveTextContent('$42.75');

    });

    // 9j
    it('places an order', async () => {
        // create a component to see the url path
        function Location() {
            const location = useLocation();
            return <div data-testid="url-path">{location.pathname}</div>;
        }

        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
                <Location />
            </MemoryRouter>
        );

        const placeOrderBtn = screen.getByTestId('place-order-button');
        await user.click(placeOrderBtn);

        expect(axios.post).toHaveBeenCalledWith('/api/orders');
        expect(loadCart).toHaveBeenCalled();
        expect(loadCart).toHaveBeenCalledTimes(1);

        expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');

    })

});