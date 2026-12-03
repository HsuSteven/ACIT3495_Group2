# ACIT3495_Group2

## Data Collection and Analytics System Breakdown

**Enter Data (Web App)**
- Users enter numeric data
- Stores data in MySQL

**Authentication Service**
- Validates users

**Show Results (Web App)**
- View analytics stored in MongoDB

**MongoDB**
- Stores analytics

**Analytics Service**
- Reads data from MySQL
- Calculates analytics -> stores in MongoDB

**MySQL DB**
- Stores raw data

# Cloud Deployment Instructions (AKS)

---

## 1. Prerequisites
- Azure CLI (`az`) and `kubectl` installed
- Clone the Repo:
```bash
git clone [https://github.com/HsuSteven/ACIT3495_Group2.git](https://github.com/HsuSteven/ACIT3495_Group2.git)
cd ACIT3495_Group2
```
## 2. Connect to AKS

`az aks get-credentials --resource-group acit3495-aks_group --name acit3495-aks --overwrite-existing`

## 3. Deploy App

Launch:
`kubectl apply -f k8s/`

Check Pods &  IPs:
`kubectl get pods`
`kubectl get services`

Check Autoscaler:
`kubectl get hpa -w`

Run Load Test (k6):
`k6 run loadtest.js`

Teardown:
`kubectl delete -f k8s/`