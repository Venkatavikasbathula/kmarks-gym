export type Profile = {
    id: string;
    name: string;
    phone_number: string | null;
    created_at: string;
    updated_at: string;
  };
  
  export type Trainer = {
    id: string;
    name: string;
    contact: string;
    qualification: string;
    joining_date: string;
    created_at: string;
    updated_at: string;
  };
  
  export type Client = {
    id: string;
    name: string;
    mobile_number: string;
    height: number | null;
    weight: number | null;
    health_conditions: string | null;
    diet_type: string | null;
    lactose_tolerance: boolean;
    payment_mode: 'online' | 'offline';
    subscription_type: string;
    personal_trainer_id: string | null;
    subscription_start_date: string;
    subscription_end_date: string | null;
    status: 'active' | 'expired' | 'inactive';
    created_at: string;
    updated_at: string;
    trainers?: Trainer;
  };
  
  export type Payment = {
    id: string;
    client_id: string;
    amount: number;
    payment_date: string;
    payment_status: 'paid' | 'pending' | 'failed';
    payment_method: 'online' | 'offline' | 'cash' | 'card';
    subscription_type: string;
    created_at: string;
    clients?: Client;
  };
  