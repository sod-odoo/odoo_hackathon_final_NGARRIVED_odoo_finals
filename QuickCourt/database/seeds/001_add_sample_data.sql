-- Insert a sample User
INSERT INTO users (full_name, email, password_hash, role) VALUES
('Test User', 'user@example.com', '$2b$12$EixZaYVK13nJ4YORl43StexPzZmE4l3aR.EDq2i1h3Xy5f9yH2kOW', 'user');

-- Insert a sample Facility Owner
INSERT INTO users (full_name, email, password_hash, role) VALUES
('Test Owner', 'owner@example.com', '$2b$12$EixZaYVK13nJ4YORl43StexPzZmE4l3aR.EDq2i1h3Xy5f9yH2kOW', 'owner');

-- Insert a sample Facility owned by the Test Owner, marked as 'approved'
INSERT INTO facilities (owner_id, name, description, address, status) VALUES
(2, 'Gandhinagar Sports Club', 'A premium multi-sport facility in the heart of the city.', 'Sector 21, Gandhinagar, Gujarat', 'approved');

-- Insert some courts for the facility
INSERT INTO courts (facility_id, name, sport_type, price_per_hour) VALUES
(1, 'Badminton Court 1', 'Badminton', 350.00),
(1, 'Badminton Court 2', 'Badminton', 350.00),
(1, 'Tennis Court A', 'Tennis', 500.00);