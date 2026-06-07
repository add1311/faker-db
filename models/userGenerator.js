
import { faker } from '@faker-js/faker';

function getUser() {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}

export { getUser };
